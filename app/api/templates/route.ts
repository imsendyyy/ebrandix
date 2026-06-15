import { connectDB } from "@/lib/backend/db";
import Template from "@/models/Template";
import { NextRequest, NextResponse } from "next/server";

/* ================= GET TEMPLATES ================= */

export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);

        const category = searchParams.get("category");

        /* 🔍 FILTER */
        const query: any = {};

        if (category && category !== "All") {
            query.category = category;
        }

        

        /* 📦 FETCH */
        const templates = await Template.find(query)
            .select("_id name backgroundUrl category") // ⚡ only needed fields
            .sort({ createdAt: -1 });

        return NextResponse.json(templates);

    } catch (err) {
        console.error("🔥 TEMPLATE FETCH ERROR:", err);

        return NextResponse.json(
            { error: "Failed to fetch templates" },
            { status: 500 }
        );
    }
}