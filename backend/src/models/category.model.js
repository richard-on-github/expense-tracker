import mongoose from "mongoose";

const categorySchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    color: { type: String, default: "#6c757d" },
    type: {
      type: String,
      enum: ["expense", "income", "transfer"],
      default: "expense",
    },
  },
  { timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
