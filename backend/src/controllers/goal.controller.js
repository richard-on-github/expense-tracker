import asyncHandler from "express-async-handler";
import { Goal } from "../models/index.js";

// Helper to calculate estimated completion date
const calculateProjection = (
  targetAmount,
  savedAmount,
  rateAmount,
  ratePeriod
) => {
  const remaining = targetAmount - savedAmount;
  if (remaining <= 0) return { periodsNeeded: 0, estimatedDate: new Date() };
  if (rateAmount <= 0) return { periodsNeeded: null, estimatedDate: null };

  const periodsNeeded = remaining / rateAmount;
  let daysToAdd = 0;

  switch (ratePeriod) {
    case "day":
      daysToAdd = periodsNeeded;
      break;
    case "week":
      daysToAdd = periodsNeeded * 7;
      break;
    case "month":
      // Approximate 30.44 days per month for calculation
      daysToAdd = periodsNeeded * 30.44;
      break;
    default:
      return { periodsNeeded: null, estimatedDate: null };
  }

  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + daysToAdd);

  return { periodsNeeded, estimatedDate };
};

// @desc    Create new Goal
// @route   POST /api/v1/goals
// @access  Private
const createGoal = asyncHandler(async (req, res) => {
  const goalData = {
    ...req.body,
    user: req.user._id,
  };

  const { estimatedDate } = calculateProjection(
    goalData.targetAmount,
    goalData.savedAmount,
    goalData.savingsRateAmount,
    goalData.savingsRatePeriod
  );

  const goal = await Goal.create({ ...goalData, projectedDate: estimatedDate });
  res.status(201).json(goal);
});

// @desc    Get all Goals
// @route   GET /api/v1/goals
// @access  Private
const getGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ user: req.user._id }).sort({ targetDate: 1 });

  const goalsWithProjection = goals.map((goal) => {
    const { estimatedDate } = calculateProjection(
      goal.targetAmount,
      goal.savedAmount,
      goal.savingsRateAmount,
      goal.savingsRatePeriod
    );
    return {
      ...goal.toObject(),
      projectedDate: estimatedDate,
    };
  });

  res.json(goalsWithProjection);
});

// Other CRUD operations (update, delete) for goals would be here...

export { createGoal, getGoals };
