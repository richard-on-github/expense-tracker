import express from "express";
import userRoutes from "./user.route.js";
import transactionRoutes from "./transaction.route.js";
import categoryRoutes from "./category.route.js";
import goalRoutes from "./goal.route.js";
import debtRoutes from "./debt.route.js";
import collectiveGoalRoutes from "./collectiveGoal.route.js";
import analysisRoutes from "./analysis.route.js";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/transactions", transactionRoutes);
router.use("/categories", categoryRoutes);
router.use("/goals", goalRoutes);
router.use("/debts", debtRoutes);
router.use("/collective-goals", collectiveGoalRoutes);
router.use("/analysis", analysisRoutes);

export default router;
