import { z } from "zod";

/* 🔐 PASSWORD RULE */
const passwordSchema = z
  .string()
  .min(8, "Minimum 8 characters")
  .regex(/[A-Z]/, "Must include at least 1 uppercase letter")
  .regex(/[0-9]/, "Must include at least 1 number")
  .regex(/[^A-Za-z0-9]/, "Must include at least 1 special character");

/* 🔑 LOGIN */
export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: passwordSchema,
});

/* 🆕 SIGNUP */
export const signupSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: passwordSchema,
});