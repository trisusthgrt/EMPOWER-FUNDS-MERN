import CampaignModel from "../models/campaign.model.js";
import DonationModel from "../models/donation.model.js";
import { ApiError } from "../utils/ApiError.js";
import {
  releaseLocalPayment,
  verifySucceededPayment,
} from "./payment.service.js";

const USER_PUBLIC_POPULATE = "name email isAdmin isActive createdAt updatedAt";

export const createDonation = async (userId, { campaign, paymentId, message }) => {
  const existingDonation = await DonationModel.findOne({ paymentId });
  if (existingDonation) {
    throw new ApiError(409, "This payment has already been recorded");
  }

  const campaignDoc = await CampaignModel.findById(campaign);
  if (!campaignDoc) {
    throw new ApiError(404, "Campaign not found");
  }

  if (!campaignDoc.isActive) {
    throw new ApiError(400, "This campaign is not accepting donations");
  }

  const verifiedPayment = await verifySucceededPayment(paymentId, userId);

  let donation;
  try {
    donation = await DonationModel.create({
      amount: verifiedPayment.amount,
      message,
      campaign,
      user: userId,
      paymentId: verifiedPayment.paymentId,
    });
  } catch (error) {
    await releaseLocalPayment(verifiedPayment.paymentId);
    if (error?.code === 11000) {
      throw new ApiError(409, "This payment has already been recorded");
    }
    throw error;
  }

  try {
    await CampaignModel.findByIdAndUpdate(campaign, {
      $inc: { collectedAmount: verifiedPayment.amount },
    });
  } catch (error) {
    await DonationModel.findByIdAndDelete(donation._id);
    await releaseLocalPayment(verifiedPayment.paymentId);
    throw error;
  }

  return donation;
};

export const listDonations = async () => {
  return DonationModel.find()
    .populate("campaign")
    .populate("user", USER_PUBLIC_POPULATE)
    .sort({ createdAt: -1 });
};

export const listDonationsByCampaign = async (campaignId) => {
  return DonationModel.find({ campaign: campaignId })
    .populate("user", USER_PUBLIC_POPULATE)
    .sort({ createdAt: -1 });
};

export const listDonationsByUser = async (userId) => {
  return DonationModel.find({ user: userId })
    .populate("campaign")
    .sort({ createdAt: -1 });
};
