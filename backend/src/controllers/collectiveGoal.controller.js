import asyncHandler from "express-async-handler";
import { CollectiveGoal, Contribution, User } from "../models/index.js";

// @desc    Create new Collective Goal
// @route   POST /api/v1/collective-goals
// @access  Private
const createCollectiveGoal = asyncHandler(async (req, res) => {
  const {
    name,
    targetAmount,
    contributionAmount,
    contributionFrequency,
    members,
  } = req.body;

  // Ensure the current user is included in the members list
  if (!members.includes(req.user._id.toString())) {
    members.push(req.user._id);
  }

  // Ensure the current user is set as the treasurer
  const treasurer = req.user._id;

  const goal = await CollectiveGoal.create({
    name,
    targetAmount,
    contributionAmount,
    contributionFrequency,
    treasurer,
    members,
  });

  res.status(201).json(goal);
});

// @desc    Get all Collective Goals user is a member of
// @route   GET /api/v1/collective-goals
// @access  Private
const getCollectiveGoals = asyncHandler(async (req, res) => {
  const goals = await CollectiveGoal.find({ members: req.user._id })
    .populate("treasurer", "name")
    .populate("members", "name");

  res.json(goals);
});

// @desc    Record contribution
// @route   POST /api/v1/collective-goals/:id/contribute
// @access  Private
const recordContribution = asyncHandler(async (req, res) => {
  const goal = await CollectiveGoal.findById(req.params.id);

  if (!goal || !goal.members.includes(req.user._id)) {
    res.status(404);
    throw new Error("Collective Goal not found or user is not a member");
  }

  // In a real app, this should only be done by the contributor
  // And later validated by the treasurer. We simplify validation here.
  const contribution = await Contribution.create({
    collectiveGoal: goal._id,
    member: req.user._id,
    amount: goal.contributionAmount,
    isPaid: true,
    validatedBy: goal.treasurer,
  });

  // Update goal's total collected amount
  goal.totalCollected += contribution.amount;
  await goal.save();

  res.status(201).json({ contribution, totalCollected: goal.totalCollected });
});

// @desc    Get contribution status for a goal
// @route   GET /api/v1/collective-goals/:id/status
// @access  Private
const getGoalStatus = asyncHandler(async (req, res) => {
  const goalId = req.params.id;
  const goal = await CollectiveGoal.findById(goalId).select(
    "name targetAmount totalCollected members contributionAmount"
  );

  if (!goal || !goal.members.includes(req.user._id)) {
    res.status(404);
    throw new Error("Collective Goal not found or user is not a member");
  }

  const contributions = await Contribution.find({ collectiveGoal: goalId })
    .populate("member", "name")
    .sort({ datePaid: -1 });

  // Aggregate contributions by member
  const memberStatus = goal.members.map((memberId) => {
    const memberContributions = contributions.filter((c) =>
      c.member._id.equals(memberId)
    );
    const totalPaid = memberContributions.reduce((acc, c) => acc + c.amount, 0);
    return {
      member: memberId,
      name: memberContributions[0]?.member?.name || "Unknown User",
      totalPaid,
      paidInFull: totalPaid >= goal.contributionAmount, // Simplified check
      lastPayment: memberContributions[0]?.datePaid,
    };
  });

  res.json({ goal, memberStatus, contributions });
});

export {
  createCollectiveGoal,
  getCollectiveGoals,
  recordContribution,
  getGoalStatus,
};
