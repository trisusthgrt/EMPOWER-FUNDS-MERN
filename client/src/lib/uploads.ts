import { uploadCampaignMedia } from "../api/uploads.api";
import { isVideoFile } from "./media";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const MAX_VIDEO_SIZE_BYTES = 50 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

const validateMediaFile = (file: File) => {
  const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
  const isVideo = ALLOWED_VIDEO_TYPES.includes(file.type);

  if (!isImage && !isVideo) {
    throw new Error("Only JPG, PNG, WEBP, GIF, MP4, WEBM, and MOV files are allowed");
  }

  if (isImage && file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error("Each image must be 5MB or smaller");
  }

  if (isVideoFile(file) && file.size > MAX_VIDEO_SIZE_BYTES) {
    throw new Error("Each video must be 50MB or smaller");
  }
};

export const uploadCampaignFilesAndReturnUrls = async (files: File[]) => {
  if (!files.length) {
    return [];
  }

  files.forEach(validateMediaFile);
  const response = await uploadCampaignMedia(files);
  return response.data.urls;
};
