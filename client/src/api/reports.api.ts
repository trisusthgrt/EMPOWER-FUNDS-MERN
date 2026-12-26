import apiClient from "./client";
import { AdminReports, UserReports } from "../types";

export const getAdminReports = () =>
  apiClient.get<AdminReports>("/api/reports/admin-reports");

export const getUserReports = (userId: string) =>
  apiClient.get<UserReports>(`/api/reports/user-reports/${userId}`);
