
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/backend/db";
import { getUserFromToken } from "@/lib/backend/adminAuth";
import GeneratedPost from "@/models/GeneratedPost";
import Template from "@/models/Template";

export async function GET(req: NextRequest) {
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

    const page = Math.max(
      1,
      Number(req.nextUrl.searchParams.get("page")) || 1
    );

    const limit = 12;
    const skip = (page - 1) * limit;

    const [posts, totalPosts] = await Promise.all([
      GeneratedPost.find({ userId })
        .populate("templateId", "name category")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      GeneratedPost.countDocuments({ userId }),
    ]);

    return NextResponse.json(
      {
        success: true,
        posts,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalPosts / limit),
          totalPosts,
          limit,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("DOWNLOADS API ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load your posts" },
      { status: 500 }
    );
  }
}
