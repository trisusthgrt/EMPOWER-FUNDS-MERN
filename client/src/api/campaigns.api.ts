import apiClient from "./client";
import { CampaignPayload, CampaignType } from "../types";

export const getCampaigns = () => apiClient.get<CampaignType[]>("/api/campaigns/get-all");

export const getCampaignById = (id: string) =>
  apiClient.get<CampaignType>(`/api/campaigns/get/${id}`);

export const createCampaign = (payload: CampaignPayload) =>
  apiClient.post("/api/campaigns/create", payload);

export const updateCampaign = (id: string, payload: CampaignPayload) =>
  apiClient.put(`/api/campaigns/update/${id}`, payload);

export const deleteCampaign = (id: string) =>
  apiClient.delete(`/api/campaigns/delete/${id}`);
