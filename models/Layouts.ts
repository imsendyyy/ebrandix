import mongoose from "mongoose";

const FieldSchema = new mongoose.Schema({
  key: String,
  type: String,
  x: Number,
  y: Number,
  fontSize: Number,
  color: String,
  width: Number,
  height: Number,
});

const LayoutSchema = new mongoose.Schema({
  name: String,
  width: Number,
  height: Number,
  fields: [FieldSchema],
});

export default mongoose.models.Layouts || mongoose.model("Layouts", LayoutSchema);