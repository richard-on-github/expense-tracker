import mongoose from "mongoose";

const debtSchema = mongoose.Schema(
  {
    debtor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    creditor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: { type: Number, required: true },
    amountPaid: { type: Number, default: 0 },
    isConfirmed: { type: Boolean, default: false },
    dueDate: { type: Date },
    interestRate: { type: Number, default: 0 }, // Percentage per annum or total, needs clarification but set as base.
    motif: { type: String },
  },
  { timestamps: true }
);

const Debt = mongoose.model("Debt", debtSchema);
export default Debt;
