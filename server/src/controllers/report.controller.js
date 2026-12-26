import { getAdminReports, getUserReports } from "../services/report.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const adminReports = asyncHandler(async (_req, res) => {
  const reports = await getAdminReports();
  res.status(200).json(reports);
});

export const userReports = asyncHandler(async (req, res) => {
  const reports = await getUserReports(req.params.id);
  res.status(200).json(reports);
});
