import { z } from "zod";
import { addressSchema, emailSchema, nameSchema, passwordSchema } from "./common.validator.js";

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  address: addressSchema,
  role: z.enum(["ADMIN", "USER", "STORE_OWNER"]).optional().default("USER")
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1)
});
