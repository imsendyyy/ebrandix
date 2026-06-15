// models/User.ts

import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role:string;

  isVerified: boolean;

  verifyToken?: string;
  verifyTokenExpiry?: Date;

  // 🔥 Subscription (manual for now)
  isSubscribed: boolean;
  plan?: "basic" | "growth";

  subscriptionExpiresAt?: Date;

  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  isVerified: {
    type: Boolean,
    default: false,
  },
  role: {
    type:String,
    default:"business"
  },

  verifyToken: String,

  verifyTokenExpiry: Date,

  // 🔥 Subscription fields
  isSubscribed: {
    type: Boolean,
    default: false,
  },

  plan: {
    type: String,
    enum: ["basic", "growth"],
  },

  subscriptionExpiresAt: Date,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent model overwrite in dev
const User = models.User || model<IUser>("User", UserSchema);

export default User;