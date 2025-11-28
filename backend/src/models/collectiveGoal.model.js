import mongoose from "mongoose";

const collectiveGoalSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    targetAmount: { type: Number },
    contributionAmount: { type: Number, required: true },
    contributionFrequency: {
      type: String,
      enum: ["weekly", "monthly", "quarterly"],
      required: true,
    },
    treasurer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ],
    totalCollected: { type: Number, default: 0 },
    isCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const CollectiveGoal = mongoose.model("CollectiveGoal", collectiveGoalSchema);
export default CollectiveGoal;
