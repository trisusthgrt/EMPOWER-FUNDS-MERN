import apiClient from "./client";
import { UserType } from "../types";

export const registerUser = (payload: { name: string; email: string; password: string }) =>
  apiClient.post("/api/users/register", payload);

export const loginUser = (payload: { email: string; password: string }) =>
  apiClient.post<{ token: string; message: string }>("/api/users/login", payload);

export const getCurrentUser = () =>
  apiClient.get<{ user: UserType }>("/api/users/current-user");

export const getAllUsers = () =>
  apiClient.get<{ users: UserType[] }>("/api/users/all-users");

export const changePassword = (payload: { currentPassword: string; newPassword: string }) =>
  apiClient.post("/api/users/change-password", payload);
