import express from "express";
import { debtController } from "../controllers/index.js";
import { protect, validate } from "../middlewares/index.js";
import { debtSchema } from "../utils/joi.schemas.js";

const router = express.Router();

router
  .route("/")
  .post(protect, validate(debtSchema), debtController.initiateDebt)
  .get(protect, debtController.getMyDebts);

router.put("/:id/confirm", protect, debtController.confirmDebt);
router.post("/:id/repay", protect, debtController.recordRepayment);

export default router;
