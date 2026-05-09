import { asyncHandler } from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
import { createStore, getStoreById, getStores } from "../services/store.service.js";

export const addStore = asyncHandler(async (req, res) => {
  const data = await createStore(req.body);
  return apiResponse(res, 201, "Store created", data);
});

export const listStores = asyncHandler(async (req, res) => {
  const data = await getStores(req.query, req.user?.id);
  return apiResponse(res, 200, "Stores fetched", data);
});

export const storeDetail = asyncHandler(async (req, res) => {
  const data = await getStoreById(req.params.id, req.user?.id);
  return apiResponse(res, 200, "Store fetched", data);
});
