import { asyncHandler } from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
import { loginUser, registerUser } from "../services/auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const data = await registerUser(req.body);
  return apiResponse(res, 201, "Registered successfully", data);
});

export const login = asyncHandler(async (req, res) => {
  const data = await loginUser(req.body);
  return apiResponse(res, 200, "Login successful", data);
});
