import CampaignModel from "../models/campaign.model.js";
import { ApiError } from "../utils/ApiError.js";

export const createCampaign = async (payload) => {
  return CampaignModel.create({
    ...payload,
    collectedAmount: 0,
    images: payload.images || [],
    isActive: payload.isActive ?? true,
    showDonarsInCampaignPage: payload.showDonarsInCampaignPage ?? true,
  });
};

export const updateCampaign = async (id, payload) => {
  const campaign = await CampaignModel.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  if (!campaign) {
    throw new ApiError(404, "Campaign not found");
  }

  return campaign;
};

export const deleteCampaign = async (id) => {
  const campaign = await CampaignModel.findByIdAndDelete(id);
  if (!campaign) {
    throw new ApiError(404, "Campaign not found");
  }
  return campaign;
};

export const listCampaigns = async () => {
  return CampaignModel.find().sort({ createdAt: -1 });
};

export const getCampaignById = async (id) => {
  const campaign = await CampaignModel.findById(id);
  if (!campaign) {
    throw new ApiError(404, "Campaign not found");
  }
  return campaign;
};
