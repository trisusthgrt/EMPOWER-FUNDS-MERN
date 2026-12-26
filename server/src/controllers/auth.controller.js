import {
  changePassword,
  getCurrentUser,
  listUsers,
  loginUser,
  registerUser,
} from "../services/auth.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const register = asyncHandler(async (req, res) => {
  await registerUser(req.body);
  res.status(201).json({ message: "User created successfully" });
});

export const login = asyncHandler(async (req, res) => {
  const token = await loginUser(req.body);
  res.status(200).json({ token, message: "User logged in successfully" });
});

export const currentUser = asyncHandler(async (req, res) => {
  const user = await getCurrentUser(req.user._id);
  res.status(200).json({ user });
});

export const allUsers = asyncHandler(async (_req, res) => {
  const users = await listUsers();
  res.status(200).json({ users });
});

export const updatePassword = asyncHandler(async (req, res) => {
  await changePassword(req.user._id, req.body);
  res.status(200).json({ message: "Password updated successfully" });
});
