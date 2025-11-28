import mongoose from "mongoose";

const contributionSchema = mongoose.Schema(
  {
    collectiveGoal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CollectiveGoal",
      required: true,
    },
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: { type: Number, required: true },
    isPaid: { type: Boolean, default: false },
    datePaid: { type: Date, default: Date.now },
    validatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Treasurer
  },
  { timestamps: true }
);

const Contribution = mongoose.model("Contribution", contributionSchema);
export default Contribution;
