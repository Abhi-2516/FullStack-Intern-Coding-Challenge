import { asyncHandler } from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
import { getAdminDashboard, getStoreOwnerDashboard } from "../services/dashboard.service.js";

export const adminDashboard = asyncHandler(async (_req, res) => {
  const data = await getAdminDashboard();
  return apiResponse(res, 200, "Admin dashboard fetched", data);
});

export const storeOwnerDashboard = asyncHandler(async (req, res) => {
  const data = await getStoreOwnerDashboard(req.user.id);
  return apiResponse(res, 200, "Store owner dashboard fetched", data);
});
