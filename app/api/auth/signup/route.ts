// app/api/auth/signup/route.ts

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import User from "@/models/User";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/backend/db";
import { sendEmail } from "@/lib/backend/mailer";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { name, email, password } = await req.json();

    console.log("📥 Signup Request:", email);

    // 1. Check if user exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create verification token
    const verifyToken = jwt.sign(
      { email },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    // 4. Save user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      verifyToken,
      verifyTokenExpiry: Date.now() + 24 * 60 * 60 * 1000,
    });

    // 5. Send email
    const verifyUrl = `${process.env.NEXT_PUBLIC_DOMAIN}/verify-email?token=${verifyToken}`;

    await sendEmail(
      email,
      "Verify your email",
      `<p>Click <a href="${verifyUrl}">here</a> to verify your email</p>`
    );

    return NextResponse.json({
      message: "Signup successful. Please verify your email.",
    });

  } catch (error) {
    console.error("🔥 Signup Error:", error);

    return NextResponse.json(
      { error: "Signup failed" },
      { status: 500 }
    );
  }
}