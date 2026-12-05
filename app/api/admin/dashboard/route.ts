
import { NextResponse } from "next/server";

import { connectDB } from "@/lib/backend/db";
import { getAdminFromToken } from "@/lib/backend/adminAuth";

import User from "@/models/User";
import Template from "@/models/Template";
import Layout from "@/models/Layouts";
import GeneratedPost from "@/models/GeneratedPost";

export async function GET() {
  // 1. Verify admin authentication
  try {
    const admin = await getAdminFromToken();

    if (!admin || typeof admin === "string" || !admin.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }
  } catch {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    // 2. Connect to database
    await connectDB();

    // 3. Fetch dashboard data in parallel
    const [
      totalUsers,
      totalTemplates,
      totalLayouts,
      totalGeneratedPosts,
      recentUsers,
      recentPosts,
      recentTemplates,
    ] = await Promise.all([
      User.countDocuments(),

      Template.countDocuments(),

      Layout.countDocuments(),

      GeneratedPost.countDocuments(),

      User.find()
        .select("name email isVerified isSubscribed createdAt")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),

      GeneratedPost.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("userId", "name email")
        .populate("templateId", "name")
        .lean(),

      Template.find()
        .sort({ _id: -1 })
        .limit(5)
        .lean(),
    ]);

    // 4. Return dashboard response
    return NextResponse.json(
      {
        success: true,

        stats: {
          totalUsers,
          totalTemplates,
          totalLayouts,
          totalGeneratedPosts,
        },

        recentUsers,
        recentPosts,
        recentTemplates,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } catch (error) {
    console.error("Dashboard API Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch dashboard data",
      },
      { status: 500 }
    );
  }
}
