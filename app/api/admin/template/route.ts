import cloudinary from "@/lib/backend/cloudinary";
import { connectDB } from "@/lib/backend/db";
import Template from "@/models/Template";
import "@/models/Layouts";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const formData = await req.formData();

    const file = formData.get("file") as File;
    const name = formData.get("name") as string;
    const category = formData.get("category") as string;
    const layoutId = formData.get("layoutId") as string;

    if (!file || !name || !layoutId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // upload to cloudinary
    const uploadResult: any = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "templates" },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      stream.end(buffer);
    });

    // save to DB
    const template = await Template.create({
      name,
      category,
      layoutId,
      backgroundUrl: uploadResult.secure_url,
    });

    return NextResponse.json({ success: true, template });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create template" }, { status: 500 });
  }
}


export async function GET(req: NextRequest) {
  await connectDB();

  const { searchParams } = new URL(req.url);

  const category = searchParams.get("category");
  const layoutId = searchParams.get("layoutId");
  const isActive = searchParams.get("isActive");

  const query: any = {};

  if (category) query.category = category;
  if (layoutId) query.layoutId = layoutId;
  if (isActive) query.isActive = isActive === "true";

  const templates = await Template.find(query).populate("layoutId");

  return NextResponse.json({ templates });
}