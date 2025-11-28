import asyncHandler from "express-async-handler";
import { Debt, User } from "../models/index.js";

// @desc    Initiate a new debt (as Creditor)
// @route   POST /api/v1/debts
// @access  Private
const initiateDebt = asyncHandler(async (req, res) => {
  const { debtor, amount, dueDate, interestRate, motif } = req.body;

  // Check if debtor user ID is valid
  const debtorUser = await User.findById(debtor);
  if (!debtorUser) {
    res.status(404);
    throw new Error("Debtor user not found");
  }

  if (debtor.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error("Cannot create debt owed to yourself");
  }

  const debt = await Debt.create({
    creditor: req.user._id,
    debtor,
    amount,
    dueDate,
    interestRate,
    motif,
    isConfirmed: false, // Requires confirmation
  });

  // In a real app, send notification to the debtor here
  res
    .status(201)
    .json({
      debt,
      message: "Debt initiated, pending confirmation from debtor.",
    });
});

// @desc    Get all debts (owed by me or owed to me)
// @route   GET /api/v1/debts
// @access  Private
const getMyDebts = asyncHandler(async (req, res) => {
  const debts = await Debt.find({
    $or: [{ debtor: req.user._id }, { creditor: req.user._id }],
  })
    .populate("debtor", "name")
    .populate("creditor", "name")
    .sort({ createdAt: -1 });

  res.json(debts);
});

// @desc    Confirm debt (by Debtor)
// @route   PUT /api/v1/debts/:id/confirm
// @access  Private
const confirmDebt = asyncHandler(async (req, res) => {
  const debt = await Debt.findById(req.params.id);

  if (
    debt &&
    debt.debtor.toString() === req.user._id.toString() &&
    !debt.isConfirmed
  ) {
    debt.isConfirmed = true;
    const updatedDebt = await debt.save();
    // In a real app, send notification to the creditor here
    res.json({ debt: updatedDebt, message: "Debt successfully confirmed." });
  } else {
    res.status(404);
    throw new Error("Debt not found or already confirmed");
  }
});

// @desc    Record repayment (by Debtor, confirmation by Creditor)
// @route   POST /api/v1/debts/:id/repay
// @access  Private
const recordRepayment = asyncHandler(async (req, res) => {
  const { amount } = req.body;
  const debt = await Debt.findById(req.params.id);

  if (!debt || !debt.isConfirmed) {
    res.status(404);
    throw new Error("Debt not found or not yet confirmed");
  }

  if (debt.debtor.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to repay this debt");
  }

  // This is the simplified P2P model: repayment is pending creditor validation in a real app
  const newAmountPaid = debt.amountPaid + amount;

  if (newAmountPaid > debt.amount) {
    res.status(400);
    throw new Error("Repayment amount exceeds remaining debt");
  }

  debt.amountPaid = newAmountPaid;
  // Optional: Mark as completed if amountPaid >= amount

  const updatedDebt = await debt.save();
  // In a real app, send notification to the creditor to validate the payment received
  res.json({
    debt: updatedDebt,
    message: "Repayment recorded, waiting for creditor validation.",
  });
});

export { initiateDebt, getMyDebts, confirmDebt, recordRepayment };
