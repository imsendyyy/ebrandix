import { NextResponse } from "next/server";
import { connectDB } from "@/lib/backend/db";
import Layouts from "@/models/Layouts";



// ➕ CREATE + 📋 GET ALL
export async function GET() {
  await connectDB();
  const layouts = await Layouts.find().sort({ createdAt: -1 });
  return NextResponse.json(layouts);
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();

  const layout = await Layouts.create(body);
  return NextResponse.json(layout);
}