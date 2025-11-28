import express from "express";
import { categoryController } from "../controllers/index.js";
import { protect, validate } from "../middlewares/index.js";
import { categorySchema } from "../utils/joi.schemas.js";

const router = express.Router();

router
  .route("/")
  .post(protect, validate(categorySchema), categoryController.createCategory)
  .get(protect, categoryController.getCategories);

router
  .route("/:id")
  .put(protect, validate(categorySchema), categoryController.updateCategory)
  .delete(protect, categoryController.deleteCategory);

export default router;
