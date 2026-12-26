import {
  createDonation,
  listDonations,
  listDonationsByCampaign,
  listDonationsByUser,
} from "../services/donation.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  await createDonation(req.user._id, req.body);
  res.status(201).json({ message: "Donation created successfully" });
});

export const getAll = asyncHandler(async (_req, res) => {
  const donations = await listDonations();
  res.status(200).json(donations);
});

export const getByCampaign = asyncHandler(async (req, res) => {
  const donations = await listDonationsByCampaign(req.params.id);
  res.status(200).json(donations);
});

export const getByUser = asyncHandler(async (req, res) => {
  const donations = await listDonationsByUser(req.params.id);
  res.status(200).json(donations);
});
