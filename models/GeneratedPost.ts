// models/GeneratedPost.ts

import mongoose from "mongoose";

const GeneratedPostSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    templateId: { type: mongoose.Schema.Types.ObjectId, ref: "Template" },
    imageUrl: String,
  },
  { timestamps: true }
);

export default mongoose.models.GeneratedPost ||
  mongoose.model("GeneratedPost", GeneratedPostSchema);