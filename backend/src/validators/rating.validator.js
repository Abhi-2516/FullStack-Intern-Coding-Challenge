import { z } from "zod";

export const createRatingSchema = z.object({
  storeId: z.string().min(1),
  rating: z.number().int().min(1).max(5)
});

export const updateRatingSchema = z.object({
  rating: z.number().int().min(1).max(5)
});
