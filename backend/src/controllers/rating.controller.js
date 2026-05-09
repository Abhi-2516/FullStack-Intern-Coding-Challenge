import { asyncHandler } from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
import { createRating, updateRating } from "../services/rating.service.js";

export const addRating = asyncHandler(async (req, res) => {
  const data = await createRating(req.user.id, req.body);
  return apiResponse(res, 201, "Rating submitted", data);
});

export const editRating = asyncHandler(async (req, res) => {
  const data = await updateRating(req.user.id, req.params.id, req.body);
  return apiResponse(res, 200, "Rating updated", data);
});
