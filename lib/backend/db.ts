

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("❌ Please define MONGODB_URI in .env.local");
}

// Global cache (important for Next.js hot reload)
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = {
    conn: null,
    promise: null,
  };
}

export async function connectDB() {
  try {
    if (cached.conn) {
      console.log("🟢 Using existing DB connection");
      return cached.conn;
    }

    if (!cached.promise) {
      console.log("🟡 Creating new DB connection...");

      cached.promise = mongoose
        .connect(MONGODB_URI, {
          dbName: "ebrandix", // optional but recommended
        })
        .then((mongoose) => {
          console.log("✅ MongoDB Connected");
          return mongoose;
        })
        .catch((err) => {
          console.error("❌ MongoDB Connection Error:", err);
          throw err;
        });
    }

    cached.conn = await cached.promise;
    return cached.conn;

  } catch (error) {
    console.error("🔥 DB Connection Failed:", error);
    throw error;
  }
}