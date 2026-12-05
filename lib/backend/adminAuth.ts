import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";

const SECRET = process.env.JWT_SECRET!;

interface UserTokenPayload extends JwtPayload {
  userId: string;
}

interface AdminTokenPayload extends JwtPayload {
  id: string;
  email: string;
}

// Admin token generation
export const generateToken = (admin: any) => {
  return jwt.sign(
    {
      id: admin._id.toString(),
      email: admin.email,
    },
    SECRET,
    { expiresIn: "7d" }
  );
};

// Generic JWT verification
export const verifyToken = (token: string): JwtPayload | null => {
  try {
    const decoded = jwt.verify(token, SECRET);

    if (typeof decoded === "string") {
      return null;
    }

    return decoded;
  } catch (err) {
    console.error("JWT Verification Error:", err);
    return null;
  }
};

// User authentication
export const getUserFromToken = async (): Promise<UserTokenPayload> => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  console.log("USER TOKEN EXISTS:", !!token);
  console.log("JWT SECRET EXISTS:", !!SECRET);

  if (!token) throw new Error("No user token cookie");

  const decoded = verifyToken(token);

  console.log("DECODED USER TOKEN:", decoded);

  if (!decoded) {
    throw new Error("JWT verification failed - invalid or expired token");
  }

  if (typeof decoded.userId !== "string") {
    throw new Error("User token payload does not contain valid userId");
  }

  return decoded as UserTokenPayload;
};

// Admin authentication
export const getAdminFromToken = async (): Promise<AdminTokenPayload> => {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token) throw new Error("Unauthorized");

  const decoded = verifyToken(token);

  if (
    !decoded ||
    typeof decoded.id !== "string" ||
    typeof decoded.email !== "string"
  ) {
    throw new Error("Invalid admin token");
  }

  return decoded as AdminTokenPayload;
};