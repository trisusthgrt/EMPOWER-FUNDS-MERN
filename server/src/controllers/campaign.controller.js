import {
  createCampaign,
  deleteCampaign,
  getCampaignById,
  listCampaigns,
  updateCampaign,
} from "../services/campaign.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const create = asyncHandler(async (req, res) => {
  await createCampaign(req.body);
  res.status(201).json({ message: "Campaign created successfully" });
});

export const update = asyncHandler(async (req, res) => {
  await updateCampaign(req.params.id, req.body);
  res.status(200).json({ message: "Campaign updated successfully" });
});

export const remove = asyncHandler(async (req, res) => {
  await deleteCampaign(req.params.id);
  res.status(200).json({ message: "Campaign deleted successfully" });
});

export const getAll = asyncHandler(async (_req, res) => {
  const campaigns = await listCampaigns();
  res.status(200).json(campaigns);
});

export const getById = asyncHandler(async (req, res) => {
  const campaign = await getCampaignById(req.params.id);
  res.status(200).json(campaign);
});
