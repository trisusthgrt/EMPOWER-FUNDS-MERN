import CampaignModel from "../models/campaign.model.js";
import DonationModel from "../models/donation.model.js";
import UserModel from "../models/user.model.js";

const USER_PUBLIC_POPULATE = "name email isAdmin isActive createdAt updatedAt";

const summarizeDonations = (donations) => ({
  totalDonations: donations.length,
  totalAmount: donations.reduce((sum, donation) => sum + donation.amount, 0),
  lastFiveDonations: donations.slice(0, 5),
});

export const getAdminReports = async () => {
  const [totalUsers, totalCampaigns, donations] = await Promise.all([
    UserModel.countDocuments({}),
    CampaignModel.countDocuments({}),
    DonationModel.find({})
      .populate("campaign")
      .populate("user", USER_PUBLIC_POPULATE)
      .sort({ createdAt: -1 }),
  ]);

  return {
    totalUsers,
    totalCampaigns,
    ...summarizeDonations(donations),
  };
};

export const getUserReports = async (userId) => {
  const donations = await DonationModel.find({ user: userId })
    .populate("campaign")
    .sort({ createdAt: -1 });

  return summarizeDonations(donations);
};
