import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const SECRET = process.env.JWT_SECRET!;


export const generateToken = (admin: any) => {
  return jwt.sign(
    { id: admin._id, email: admin.email },
    SECRET,
    { expiresIn: "7d" }
  );
};

export const verifyToken = (token: string) => {
  try {
    // console.log("SECRET", SECRET)
    // console.log("TOKEN", token)
    const isVerified = jwt.verify(token, SECRET);
    // console.log(isVerified)
    return isVerified
  } catch (err) {
console.log(err)
    return null;
  }
}; 

export const getUserFromToken = async () => {
  const cookieStore = await cookies(); // ✅ await lagao

  const token = cookieStore.get("token")?.value;

  if (!token) throw new Error("No token");

  const decoded = verifyToken(token);

  if (!decoded) throw new Error("Invalid token");

  return decoded;
};

export const getAdminFromToken = async () => {
  const cookieStore = await cookies();

  const token = cookieStore.get("admin_token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const decoded = verifyToken(token);

  if (!decoded || typeof decoded === "string") {
    throw new Error("Invalid admin token");
  }

  return decoded;
};