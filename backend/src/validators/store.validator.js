import { z } from "zod";
import { addressSchema, emailSchema, nameSchema } from "./common.validator.js";

export const createStoreSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  address: addressSchema,
  ownerId: z.string().min(1)
});
