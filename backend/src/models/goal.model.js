import mongoose from "mongoose";

const goalSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    savedAmount: { type: Number, default: 0 },
    savingsRateAmount: { type: Number, default: 0 },
    savingsRatePeriod: {
      type: String,
      enum: ["day", "week", "month"],
      default: "month",
    },
    targetDate: { type: Date },
    isCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Goal = mongoose.model("Goal", goalSchema);
export default Goal;
