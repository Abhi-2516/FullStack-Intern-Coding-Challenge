import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import { ApiError } from "../utils/ApiError.js";
import { signAccessToken } from "../utils/jwt.js";

const baseUserSelect = {
  id: true,
  name: true,
  email: true,
  address: true,
  role: true,
  createdAt: true
};

export const registerUser = async (payload) => {
  const exists = await prisma.user.findUnique({ where: { email: payload.email } });
  if (exists) throw new ApiError(409, "Email already exists");
  const hashedPassword = await bcrypt.hash(payload.password, 10);
  const user = await prisma.user.create({
    data: { ...payload, password: hashedPassword, role: payload.role || "USER" },
    select: baseUserSelect
  });
  const token = signAccessToken({ userId: user.id, role: user.role });
  return { user, token };
};

export const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new ApiError(401, "Invalid credentials");
  const matched = await bcrypt.compare(password, user.password);
  if (!matched) throw new ApiError(401, "Invalid credentials");
  const token = signAccessToken({ userId: user.id, role: user.role });
  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role
    }
  };
};
