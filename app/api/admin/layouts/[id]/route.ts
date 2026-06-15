import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Layout from "@/models/Layouts";

const connectDB = async () => {
  if (mongoose.connections[0].readyState) return;
  await mongoose.connect(process.env.MONGO_URI!);
};

// ✏️ UPDATE
export async function PUT(req: Request, { params }: any) {
  await connectDB();
  const body = await req.json();

  const updated = await Layout.findByIdAndUpdate(
    params.id,
    body,
    { new: true }
  );

  return NextResponse.json(updated);
}

// 🗑 DELETE
export async function DELETE(req: Request, { params }: any) {
  await connectDB();

  await Layout.findByIdAndDelete(params.id);

  return NextResponse.json({ message: "Deleted" });
}