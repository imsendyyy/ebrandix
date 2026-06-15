import { NextRequest, NextResponse } from "next/server";
import Business from "@/models/Business";
import { connectDB } from "@/lib/backend/db";
import cloudinary from "@/lib/backend/cloudinary";
import { getUserFromToken } from "@/lib/backend/adminAuth";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { userId } = await getUserFromToken();
    //  console.log("userId", userId)

    if (!userId) {
      return NextResponse.json(
        { message: "UserId is required" },
        { status: 400 }
      );
    }

    // 🔥 get form data (not JSON)
    const formData = await req.formData();

    const businessName = formData.get("businessName") as string;
    const phone = formData.get("phone") as string;
    const category = formData.get("category") as string;
    const address = formData.get("address") as string;
    const file = formData.get("logo") as File;

    // 🔒 Validation
    if (!businessName || !phone || !category || !file) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // 🚫 Check duplicate
    const existing = await Business.findOne({ userId });
    if (existing) {
      return NextResponse.json(
        { message: "Business already exists" },
        { status: 400 }
      );
    }

    // 🔥 Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 🔥 Upload to Cloudinary
    const uploadResult: any = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: "ebrandix/logos" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    // ✅ Save with uploaded URL
    const business = await Business.create({
      userId,
      businessName,
      phone,
      category,
      address,
      logo: uploadResult.secure_url,
    });

    return NextResponse.json({
      message: "Business created successfully",
      data: business,
    });

  } catch (error) {
    console.error("CREATE BUSINESS ERROR:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    // const userId = req.nextUrl.searchParams.get("userId");
    const { userId } = await getUserFromToken();
    //  console.log("userId", userId)

    if (!userId) {
      return NextResponse.json(
        { message: "UserId is required" },
        { status: 400 }
      );
    }

    const business = await Business.findOne({ userId });

    if (!business) {
      return NextResponse.json(null); // important for UI
    }

    return NextResponse.json(business);

  } catch (error) {
    console.error("GET BUSINESS ERROR:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}