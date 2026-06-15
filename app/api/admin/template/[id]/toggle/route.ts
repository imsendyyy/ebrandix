import { connectDB } from "@/lib/backend/db";
import Template from "@/models/Template";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await connectDB();

  const template = await Template.findById(params.id);

  if (!template) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  template.isActive = !template.isActive;
  await template.save();

  return NextResponse.json({ success: true, template });
}