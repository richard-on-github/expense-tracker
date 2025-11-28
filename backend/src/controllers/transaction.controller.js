import asyncHandler from "express-async-handler";
import { Transaction, Category } from "../models/index.js";

const createTransaction = asyncHandler(async (req, res) => {
  const { amount, type, description, date, category } = req.body;

  // Check if category belongs to the user
  const categoryExists = await Category.findOne({
    _id: category,
    user: req.user._id,
  });
  if (!categoryExists) {
    res.status(404);
    throw new Error("Category not found or does not belong to user");
  }

  const transaction = new Transaction({
    user: req.user._id,
    amount,
    type,
    description,
    date,
    category,
  });

  const createdTransaction = await transaction.save();
  res.status(201).json(createdTransaction);
});

const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id })
    .populate("category", "name color type")
    .sort({ date: -1 });
  res.json(transactions);
});

// Other CRUD operations (update, delete, get by id) would be added here...

export { createTransaction, getTransactions };
