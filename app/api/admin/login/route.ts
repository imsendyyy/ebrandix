import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/backend/db";
import Admin from "@/models/Admin";
import { generateToken } from "@/lib/backend/adminAuth";

export async function POST(req: Request) {
  await connectDB();

  const { email, password } = await req.json();

  const admin = await Admin.findOne({ email });
  if (!admin) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    return NextResponse.json({ error: "Invalid password" }, { status: 400 });
  }

  const token = generateToken(admin);

  const res = NextResponse.json({ message: "Login success" });

  res.cookies.set("admin_token", token, {
    httpOnly: true,
    secure: false,  // true in production (HTTPS)
    path: "/",
  });

  return res;
}