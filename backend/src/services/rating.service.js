import { prisma } from "../config/prisma.js";
import { ApiError } from "../utils/ApiError.js";

export const createRating = async (userId, payload) => {
  const store = await prisma.store.findUnique({ where: { id: payload.storeId } });
  if (!store) throw new ApiError(404, "Store not found");
  const exists = await prisma.rating.findUnique({
    where: { userId_storeId: { userId, storeId: payload.storeId } }
  });
  if (exists) throw new ApiError(409, "Rating already exists, use update");
  return prisma.rating.create({
    data: { userId, storeId: payload.storeId, rating: payload.rating }
  });
};

export const updateRating = async (userId, ratingId, payload) => {
  const rating = await prisma.rating.findUnique({ where: { id: ratingId } });
  if (!rating) throw new ApiError(404, "Rating not found");
  if (rating.userId !== userId) throw new ApiError(403, "Forbidden");
  return prisma.rating.update({ where: { id: ratingId }, data: { rating: payload.rating } });
};
