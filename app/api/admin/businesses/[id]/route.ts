
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/lib/backend/db";
import { getAdminFromToken } from "@/lib/backend/adminAuth";

import Business from "@/models/Business";

type Context = {
    params: Promise<{ id: string }>;
};

export async function GET(
    req: Request,
    { params }: Context
) {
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
        // 2. Connect database
        await connectDB();

        // 3. Get business ID
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, error: "Invalid business ID" },
                { status: 400 }
            );
        }

        // 4. Fetch business with owner details
        const business = await Business.findById(id)
            .populate("userId", "name email isVerified createdAt")
            .lean();

        if (!business) {
            return NextResponse.json(
                { success: false, error: "Business not found" },
                { status: 404 }
            );
        }

        // 5. Return response
        return NextResponse.json(
            {
                success: true,
                business,
            },
            {
                headers: {
                    "Cache-Control": "no-store",
                },
            }
        );

    } catch (error) {
        console.error("Business Details API Error:", error);

        return NextResponse.json(
            {
                success: false,
                error: "Failed to fetch business details",
            },
            { status: 500 }
        );
    }
}
