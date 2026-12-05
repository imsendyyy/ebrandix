
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Layout from "@/models/Layouts";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGO_URI!);
};

type Context = {
  params: Promise<{ id: string }>;
};

// GET - Fetch single layout
export async function GET(
  req: Request,
  { params }: Context
) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid layout ID" },
        { status: 400 }
      );
    }

    const layout = await Layout.findById(id);

    if (!layout) {
      return NextResponse.json(
        { success: false, message: "Layout not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      layout,
    });
  } catch (error) {
    console.error("GET Layout Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch layout" },
      { status: 500 }
    );
  }
}

// PUT - Update layout
export async function PUT(
  req: Request,
  { params }: Context
) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid layout ID" },
        { status: 400 }
      );
    }

    const body = await req.json();

    const updated = await Layout.findByIdAndUpdate(
      id,
      body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Layout not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Layout updated successfully",
      layout: updated,
    });
  } catch (error) {
    console.error("PUT Layout Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update layout" },
      { status: 500 }
    );
  }
}

// DELETE - Delete layout
export async function DELETE(
  req: Request,
  { params }: Context
) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid layout ID" },
        { status: 400 }
      );
    }

    const deleted = await Layout.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Layout not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Layout deleted successfully",
    });
  } catch (error) {
    console.error("DELETE Layout Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete layout" },
      { status: 500 }
    );
  }
}
