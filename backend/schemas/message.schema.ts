import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
  message: { type: String, required: true },
  sender: { type: Object, required: true },
  receiver: { type: Object, default: null },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Message", MessageSchema);
