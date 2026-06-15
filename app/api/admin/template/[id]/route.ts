import cloudinary from "@/lib/backend/cloudinary";
import { connectDB } from "@/lib/backend/db";
import Template from "@/models/Template";
import { NextRequest, NextResponse } from "next/server";

// ✅ GET SINGLE TEMPLATE
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const template = await Template.findById(params.id).populate("layoutId");

    if (!template) {
      return NextResponse.json({ error: "Template not found" }, { status: 404 });
    }

    return NextResponse.json({ template });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch template" }, { status: 500 });
  }
}


// ✅ UPDATE TEMPLATE
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const formData = await req.formData();

    const file = formData.get("file") as File | null;
    const name = formData.get("name") as string;
    const category = formData.get("category") as string;
    const layoutId = formData.get("layoutId") as string;

    const template = await Template.findById(params.id);

    if (!template) {
      return NextResponse.json({ error: "Template not found" }, { status: 404 });
    }

    let backgroundUrl = template.backgroundUrl;

    // 👉 if new image uploaded
    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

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

      backgroundUrl = uploadResult.secure_url;
    }

    // update fields
    template.name = name || template.name;
    template.category = category || template.category;
    template.layoutId = layoutId || template.layoutId;
    template.backgroundUrl = backgroundUrl;

    await template.save();

    return NextResponse.json({ success: true, template });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update template" }, { status: 500 });
  }
}


// ✅ DELETE TEMPLATE
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const template = await Template.findByIdAndDelete(params.id);

    if (!template) {
      return NextResponse.json({ error: "Template not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete template" }, { status: 500 });
  }
}