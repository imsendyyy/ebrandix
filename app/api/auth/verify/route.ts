// app/api/auth/verify/route.ts

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";


import User from "@/models/User";
import { connectDB } from "@/lib/backend/db";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { token } = await req.json();

    if (!token) {
      return NextResponse.json(
        { error: "Token missing" },
        { status: 400 }
      );
    }

    // 1. Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { email: string };

    // 2. Find user
    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 400 }
      );
    }

    // 3. Check expiry (extra safety)
    if (user.verifyTokenExpiry && user.verifyTokenExpiry < new Date()) {
      return NextResponse.json(
        { error: "Token expired" },
        { status: 400 }
      );
    }

    // 4. Mark verified
    user.isVerified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;

    await user.save();

    return NextResponse.json({
      message: "Email verified successfully ✅",
    });

  } catch (error) {
    console.error("🔥 Verify Error:", error);

    return NextResponse.json(
      { error: "Invalid or expired token" },
      { status: 400 }
    );
  }
}