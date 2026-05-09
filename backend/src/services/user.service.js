import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import { parsePagination, parseSort } from "../utils/query.js";
import { ApiError } from "../utils/ApiError.js";

export const createUserByAdmin = async (payload) => {
  const exists = await prisma.user.findUnique({ where: { email: payload.email } });
  if (exists) throw new ApiError(409, "Email already exists");
  const password = await bcrypt.hash(payload.password, 10);
  return prisma.user.create({
    data: { ...payload, password },
    select: { id: true, name: true, email: true, address: true, role: true, createdAt: true }
  });
};

export const getUsers = async (query) => {
  const { page, limit, skip } = parsePagination(query);
  const orderBy = parseSort(query, ["name", "email", "address", "role", "createdAt"]);
  const where = {
    name: query.name ? { contains: query.name, mode: "insensitive" } : undefined,
    email: query.email ? { contains: query.email, mode: "insensitive" } : undefined,
    address: query.address ? { contains: query.address, mode: "insensitive" } : undefined,
    role: query.role || undefined
  };
  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      select: { id: true, name: true, email: true, address: true, role: true, createdAt: true }
    }),
    prisma.user.count({ where })
  ]);
  return { items, total, page, limit };
};

export const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true,
      stores: { select: { id: true, name: true, ratings: { select: { rating: true } } } }
    }
  });
  if (!user) throw new ApiError(404, "User not found");
  if (user.role === "STORE_OWNER") {
    const ratingAvg =
      user.stores.length === 0
        ? 0
        : user.stores.reduce((acc, s) => {
            const storeAvg = s.ratings.length
              ? s.ratings.reduce((sum, r) => sum + r.rating, 0) / s.ratings.length
              : 0;
            return acc + storeAvg;
          }, 0) / user.stores.length;
    return { ...user, storeRating: Number(ratingAvg.toFixed(2)) };
  }
  return user;
};

export const updatePassword = async (userId, payload) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new ApiError(404, "User not found");
  const ok = await bcrypt.compare(payload.currentPassword, user.password);
  if (!ok) throw new ApiError(400, "Current password is incorrect");
  const password = await bcrypt.hash(payload.newPassword, 10);
  await prisma.user.update({ where: { id: userId }, data: { password } });
};
