import mongoose from "mongoose";

const TemplateSchema = new mongoose.Schema({
  name: String,
  backgroundUrl: String,
  layoutId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Layouts",
  },
  category: String,
  isActive: { type: Boolean, default: true },
});

export default mongoose.models.Template || mongoose.model("Template", TemplateSchema);