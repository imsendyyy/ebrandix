import mongoose from "mongoose";

const TemplateSchema =
  mongoose.models.Template?.schema ||
  new mongoose.Schema({
    name: String,
    backgroundUrl: String,
    layoutId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Layouts",
    },
    category: String,
    isActive: { type: Boolean, default: true },
  });

const Template =
  mongoose.models.Template ||
  mongoose.model("Template", TemplateSchema);

export default Template;