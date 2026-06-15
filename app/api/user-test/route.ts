import { NextResponse } from "next/server";
import User from "@/models/User";
import { connectDB } from "@/lib/backend/db";

export async function GET() {
  try {
    await connectDB();

    const user = await User.create({
      name: "Test User",
      email: "test@example.com",
      password: "123456",
    });

    return NextResponse.json({
      message: "User created",
      user,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}