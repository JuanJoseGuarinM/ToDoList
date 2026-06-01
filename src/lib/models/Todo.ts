// src/lib/models/Todo.ts
import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  startDate: { type: Number },
  endDate: { type: Number },
  state: { type: String, enum: ["pending", "inProgress", "done"], default: "pending" },
});

export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema);
