import { asyncHandler } from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
import { createUserByAdmin, getUserById, getUsers, updatePassword } from "../services/user.service.js";

export const createUser = asyncHandler(async (req, res) => {
  const data = await createUserByAdmin(req.body);
  return apiResponse(res, 201, "User created", data);
});

export const listUsers = asyncHandler(async (req, res) => {
  const data = await getUsers(req.query);
  return apiResponse(res, 200, "Users fetched", data);
});

export const userDetail = asyncHandler(async (req, res) => {
  const data = await getUserById(req.params.id);
  return apiResponse(res, 200, "User fetched", data);
});

export const passwordUpdate = asyncHandler(async (req, res) => {
  await updatePassword(req.user.id, req.body);
  return apiResponse(res, 200, "Password updated");
});
