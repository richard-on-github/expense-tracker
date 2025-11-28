import asyncHandler from "express-async-handler";
import { Category } from "../models/index.js";

// @desc    Create new category
// @route   POST /api/v1/categories
// @access  Private
const createCategory = asyncHandler(async (req, res) => {
  const { name, color, type } = req.body;

  const categoryExists = await Category.findOne({ user: req.user._id, name });

  if (categoryExists) {
    res.status(400);
    throw new Error("Category already exists for this user");
  }

  const category = await Category.create({
    user: req.user._id,
    name,
    color,
    type,
  });

  res.status(201).json(category);
});

// @desc    Get all categories
// @route   GET /api/v1/categories
// @access  Private
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ user: req.user._id });
  res.json(categories);
});

// @desc    Update category
// @route   PUT /api/v1/categories/:id
// @access  Private
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (category) {
    category.name = req.body.name || category.name;
    category.color = req.body.color || category.color;
    category.type = req.body.type || category.type;

    const updatedCategory = await category.save();
    res.json(updatedCategory);
  } else {
    res.status(404);
    throw new Error("Category not found");
  }
});

// @desc    Delete category
// @route   DELETE /api/v1/categories/:id
// @access  Private
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (category) {
    await Category.deleteOne({ _id: req.params.id });
    res.json({ message: "Category removed" });
  } else {
    res.status(404);
    throw new Error("Category not found");
  }
});

export { createCategory, getCategories, updateCategory, deleteCategory };
