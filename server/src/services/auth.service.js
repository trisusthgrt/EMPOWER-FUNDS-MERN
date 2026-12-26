import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { BCRYPT_SALT_ROUNDS } from "../constants/auth.js";
import { env } from "../config/env.js";
import UserModel from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await UserModel.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, "User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
  await UserModel.create({
    name,
    email,
    password: hashedPassword,
    isAdmin: false,
    isActive: true,
  });
};

export const loginUser = async ({ email, password }) => {
  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new ApiError(400, "User does not exist");
  }

  const passwordsMatched = await bcrypt.compare(password, user.password);
  if (!passwordsMatched) {
    throw new ApiError(400, "Invalid credentials");
  }

  if (!user.isActive) {
    throw new ApiError(401, "Account is inactive");
  }

  const token = jwt.sign(
    {
      userId: user._id,
      email: user.email,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );

  return token;
};

export const getCurrentUser = async (userId) => {
  const user = await UserModel.findById(userId).select("-password");
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  return user;
};

export const listUsers = async () => {
  return UserModel.find().select("-password").sort({ createdAt: -1 });
};

export const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const passwordsMatched = await bcrypt.compare(currentPassword, user.password);
  if (!passwordsMatched) {
    throw new ApiError(400, "Current password is incorrect");
  }

  user.password = await bcrypt.hash(newPassword, BCRYPT_SALT_ROUNDS);
  await user.save();
};
