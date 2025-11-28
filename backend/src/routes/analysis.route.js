import express from "express";
import { analysisController } from "../controllers/index.js";
import { protect } from "../middlewares/index.js";

const router = express.Router();

router.get("/monthly-summary", protect, analysisController.getMonthlySummary);
router.get(
  "/category-breakdown",
  protect,
  analysisController.getCategoryBreakdown
);

export default router;
