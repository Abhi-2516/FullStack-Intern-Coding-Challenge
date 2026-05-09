import { prisma } from "../config/prisma.js";
import { ApiError } from "../utils/ApiError.js";
import { parsePagination, parseSort } from "../utils/query.js";

export const createStore = async (payload) => {
  const owner = await prisma.user.findUnique({ where: { id: payload.ownerId } });
  if (!owner || owner.role !== "STORE_OWNER") {
    throw new ApiError(400, "Owner must be a STORE_OWNER user");
  }
  return prisma.store.create({ data: payload });
};

export const getStores = async (query, userId) => {
  const { page, limit, skip } = parsePagination(query);
  const orderBy = parseSort(query, ["name", "email", "address", "createdAt"]);
  const where = {
    name: query.name ? { contains: query.name, mode: "insensitive" } : undefined,
    address: query.address ? { contains: query.address, mode: "insensitive" } : undefined,
    email: query.email ? { contains: query.email, mode: "insensitive" } : undefined
  };
  const [stores, total] = await Promise.all([
    prisma.store.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      include: {
        ratings: { select: { id: true, rating: true, userId: true } }
      }
    }),
    prisma.store.count({ where })
  ]);

  const items = stores.map((store) => {
    const overallRating = store.ratings.length
      ? store.ratings.reduce((acc, r) => acc + r.rating, 0) / store.ratings.length
      : 0;
    const currentUserRating = userId ? store.ratings.find((r) => r.userId === userId) : null;
    return {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      overallRating: Number(overallRating.toFixed(2)),
      userRating: currentUserRating?.rating || null,
      userRatingId: currentUserRating?.id || null
    };
  });
  return { items, total, page, limit };
};

export const getStoreById = async (id, userId) => {
  const store = await prisma.store.findUnique({
    where: { id },
    include: { ratings: true, owner: { select: { id: true, name: true, email: true } } }
  });
  if (!store) throw new ApiError(404, "Store not found");
  const overallRating = store.ratings.length
    ? store.ratings.reduce((acc, r) => acc + r.rating, 0) / store.ratings.length
    : 0;
  return {
    id: store.id,
    name: store.name,
    email: store.email,
    address: store.address,
    owner: store.owner,
    overallRating: Number(overallRating.toFixed(2)),
    userRating: userId ? store.ratings.find((r) => r.userId === userId)?.rating || null : null
  };
};
