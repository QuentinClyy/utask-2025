import mongoose from "mongoose";

const ColumnSchema = new mongoose.Schema({
  name: { type: String, required: true },
  boardId: { type: mongoose.Schema.Types.ObjectId, ref: "Board" },
});

export default mongoose.model("Column", ColumnSchema);