import { storeCampaignMedia } from "../services/upload.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

export const uploadMedia = asyncHandler(async (req, res) => {
  const files = req.files || [];

  if (!files.length) {
    throw new ApiError(400, "Select at least one photo or video");
  }

  const urls = await storeCampaignMedia(files);
  res.status(201).json({ urls });
});
