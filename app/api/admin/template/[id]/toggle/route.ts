import { connectDB } from "@/lib/backend/db";
import Template from "@/models/Template";
import { NextRequest, NextResponse } from "next/server";

type Context = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  req: NextRequest,
  { params }: Context
) {
  try {
    const { id } = await params;

    await connectDB();

    const template = await Template.findById(id);

    if (!template) {
      return NextResponse.json(
        { error: "Not found" },
        { status: 404 }
      );
    }

    template.isActive = !template.isActive;

    await template.save();

    return NextResponse.json({
      success: true,
      template,
    });
  } catch (error) {
    console.error("Toggle Template Error:", error);

    return NextResponse.json(
      { error: "Failed to toggle template status" },
      { status: 500 }
    );
  }
}