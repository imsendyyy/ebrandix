
import { NextResponse } from "next/server";

import { connectDB } from "@/lib/backend/db";
import { getAdminFromToken } from "@/lib/backend/adminAuth";

import Business from "@/models/Business";

export async function GET(req: Request) {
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

    // 3. Read search query
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim();

    // Escape special regex characters
    const safeSearch = search?.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const filter = safeSearch
      ? {
          $or: [
            { businessName: { $regex: safeSearch, $options: "i" } },
            { phone: { $regex: safeSearch, $options: "i" } },
            { category: { $regex: safeSearch, $options: "i" } },
          ],
        }
      : {};

    // 4. Fetch businesses and stats
    const [
      businesses,
      totalBusinesses,
      freeBusinesses,
      proBusinesses,
      agencyBusinesses,
      lockedBusinesses,
    ] = await Promise.all([
      Business.find(filter)
        .populate("userId", "name email isVerified")
        .sort({ createdAt: -1 })
        .lean(),

      Business.countDocuments(),

      Business.countDocuments({ plan: "free" }),

      Business.countDocuments({ plan: "pro" }),

      Business.countDocuments({ plan: "agency" }),

      Business.countDocuments({ isLocked: true }),
    ]);

    // 5. Return response
    return NextResponse.json(
      {
        success: true,
        stats: {
          totalBusinesses,
          freeBusinesses,
          proBusinesses,
          agencyBusinesses,
          lockedBusinesses,
        },
        businesses,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );

  } catch (error) {
    console.error("Businesses API Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch businesses",
      },
      { status: 500 }
    );
  }
}
