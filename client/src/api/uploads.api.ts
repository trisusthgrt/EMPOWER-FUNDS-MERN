import apiClient from "./client";

export const uploadCampaignMedia = (files: File[]) => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });

  return apiClient.post<{ urls: string[] }>("/api/uploads", formData);
};
