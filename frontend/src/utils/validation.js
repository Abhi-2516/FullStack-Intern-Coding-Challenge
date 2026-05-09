import { z } from "zod";

const name = z.string().min(20).max(60);
const address = z.string().min(1).max(400);
const email = z.string().email();
const password = z
  .string()
  .min(8)
  .max(16)
  .regex(/[A-Z]/, "At least one uppercase letter required")
  .regex(/[^A-Za-z0-9]/, "At least one special character required");

export const registerSchema = z.object({
  name,
  email,
  address,
  password,
  role: z.enum(["ADMIN", "USER", "STORE_OWNER"]).default("USER")
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1)
});

export const passwordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: password
});
