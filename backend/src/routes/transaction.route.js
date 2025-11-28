import express from "express";
import { transactionController } from "../controllers/index.js";
import { protect, validate } from "../middlewares/index.js";
import { transactionSchema } from "../utils/joi.schemas.js";

const router = express.Router();

router
  .route("/")
  .post(
    protect,
    validate(transactionSchema),
    transactionController.createTransaction
  )
  .get(protect, transactionController.getTransactions);

// router.route('/:id').put(protect, ...).delete(protect, ...);

export default router;
