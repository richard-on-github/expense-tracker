import express from "express";
import { goalController } from "../controllers/index.js";
import { protect, validate } from "../middlewares/index.js";
import { goalSchema } from "../utils/joi.schemas.js";

const router = express.Router();

router
  .route("/")
  .post(protect, validate(goalSchema), goalController.createGoal)
  .get(protect, goalController.getGoals);

// Add PUT/DELETE routes here if necessary

export default router;
