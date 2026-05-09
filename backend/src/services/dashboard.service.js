import { prisma } from "../config/prisma.js";

export const getAdminDashboard = async () => {
  const [totalUsers, totalStores, totalRatings] = await Promise.all([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count()
  ]);
  return { totalUsers, totalStores, totalRatings };
};

export const getStoreOwnerDashboard = async (ownerId) => {
  const stores = await prisma.store.findMany({
    where: { ownerId },
    include: {
      ratings: {
        include: {
          user: { select: { id: true, name: true, email: true } }
        }
      }
    }
  });
  const allRatings = stores.flatMap((store) => store.ratings.map((r) => ({ ...r, storeName: store.name })));
  const averageStoreRating = allRatings.length
    ? allRatings.reduce((sum, r) => sum + r.rating, 0) / allRatings.length
    : 0;
  return {
    averageStoreRating: Number(averageStoreRating.toFixed(2)),
    ratings: allRatings.map((r) => ({
      id: r.id,
      rating: r.rating,
      submittedAt: r.createdAt,
      storeName: r.storeName,
      user: r.user
    }))
  };
};
