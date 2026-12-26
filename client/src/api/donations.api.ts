import apiClient from "./client";
import { DonationType } from "../types";

export const createDonation = (payload: {
  campaign: string;
  paymentId: string;
  message?: string;
}) => apiClient.post("/api/donations/create", payload);

export const getAllDonations = () =>
  apiClient.get<DonationType[]>("/api/donations/get-all");

export const getDonationsByCampaign = (campaignId: string) =>
  apiClient.get<DonationType[]>(`/api/donations/get-donations-by-campaign/${campaignId}`);

export const getDonationsByUser = (userId: string) =>
  apiClient.get<DonationType[]>(`/api/donations/get-donations-by-user/${userId}`);
