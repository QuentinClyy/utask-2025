import mongoose from "mongoose";

const CardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  columnId: { type: mongoose.Schema.Types.ObjectId, ref: "Column" },
  dueDate: { type: Date, required: true },
  priority: { type: Number, required: true, },
  isCompleted: { type: Boolean, default: false },
});

export default mongoose.model("Card", CardSchema);