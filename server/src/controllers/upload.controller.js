import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

export const uploadMedia = asyncHandler(async (req, res) => {
  const files = req.files || [];

  if (!files.length) {
    throw new ApiError(400, "Select at least one photo or video");
  }

  const urls = files.map((file) => `/uploads/${file.filename}`);
  res.status(201).json({ urls });
});
