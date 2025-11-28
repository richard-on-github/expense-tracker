import express from "express";
import { collectiveGoalController } from "../controllers/index.js";
import { protect, validate } from "../middlewares/index.js";
import { collectiveGoalSchema } from "../utils/joi.schemas.js";

const router = express.Router();

router
  .route("/")
  .post(
    protect,
    validate(collectiveGoalSchema),
    collectiveGoalController.createCollectiveGoal
  )
  .get(protect, collectiveGoalController.getCollectiveGoals);

router.post(
  "/:id/contribute",
  protect,
  collectiveGoalController.recordContribution
);
router.get("/:id/status", protect, collectiveGoalController.getGoalStatus);

export default router;
