
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/backend/db";
import { getUserFromToken } from "@/lib/backend/adminAuth";
import GeneratedPost from "@/models/GeneratedPost";
import Business from "@/models/Business";
import Template from "@/models/Template";

export async function GET() {
  try {
    await connectDB();
      console.log("Template import:", Template);
      console.log("Mongoose models:", Object.keys(mongoose.models));
      console.log("Template registered:", mongoose.models.Template);
    const { userId } = await getUserFromToken();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const [
      totalPosts,
      monthlyPosts,
      recentPosts,
      business,
    ] = await Promise.all([
      GeneratedPost.countDocuments({ userId }),

      GeneratedPost.countDocuments({
        userId,
        createdAt: { $gte: startOfMonth },
      }),

      GeneratedPost.find({ userId })
        .populate("templateId", "name category")
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),

      Business.findOne({ userId })
        .select("businessName logo category")
        .lean(),
    ]);

    return NextResponse.json(
      {
        success: true,
        stats: {
          totalPosts,
          monthlyPosts,
        },
        recentPosts,
        business,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("DASHBOARD API ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load dashboard" },
      { status: 500 }
    );
  }
}
