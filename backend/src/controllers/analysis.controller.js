import asyncHandler from "express-async-handler";
import { Transaction } from "../models/index.js";

const getMonthlySummary = asyncHandler(async (req, res) => {
  const summary = await Transaction.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          type: "$type",
        },
        total: { $sum: "$amount" },
      },
    },
    {
      $group: {
        _id: { year: "$_id.year", month: "$_id.month" },
        income: {
          $sum: { $cond: [{ $eq: ["$_id.type", "income"] }, "$total", 0] },
        },
        expense: {
          $sum: { $cond: [{ $eq: ["$_id.type", "expense"] }, "$total", 0] },
        },
      },
    },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: "$_id.month",
        income: 1,
        expense: 1,
        balance: { $subtract: ["$income", "$expense"] },
      },
    },
    { $sort: { year: -1, month: -1 } },
  ]);
  res.json(summary);
});

const getCategoryBreakdown = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;

  const pipeline = [
    { $match: { user: req.user._id, type: "expense" } },
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "categoryDetails",
      },
    },
    { $unwind: "$categoryDetails" },
    {
      $group: {
        _id: "$category",
        categoryName: { $first: "$categoryDetails.name" },
        totalSpent: { $sum: "$amount" },
      },
    },
    { $sort: { totalSpent: -1 } },
  ];

  // Add date filtering if provided
  if (startDate && endDate) {
    pipeline[0].$match.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  const breakdown = await Transaction.aggregate(pipeline);
  res.json(breakdown);
});

export { getMonthlySummary, getCategoryBreakdown };
