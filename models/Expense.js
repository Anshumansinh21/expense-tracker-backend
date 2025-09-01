import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      enum: [
        "food",
        "transport",
        "entertainment",
        "utilities",
        "shopping",
        "health",
        "other",
      ],
      default: "other",
    },
    date: { type: Date, default: Date.now, required: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
