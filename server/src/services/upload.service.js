import fs from "fs/promises";
import cloudinary, { isCloudinaryConfigured } from "../config/cloudinary.js";
import { ApiError } from "../utils/ApiError.js";

const removeLocalFiles = async (files) => {
  await Promise.all(
    files.map(async (file) => {
      if (!file?.path) {
        return;
      }
      try {
        await fs.unlink(file.path);
      } catch {
        // Local cleanup should not hide the original upload error.
      }
    })
  );
};

const uploadFileToCloudinary = async (file) => {
  const isVideo = file.mimetype.startsWith("video/");

  try {
    const result = await cloudinary.uploader.upload(file.path, {
      folder: "empowerfunds",
      resource_type: isVideo ? "video" : "image",
      use_filename: false,
      unique_filename: true,
      overwrite: false,
    });

    if (!result?.secure_url) {
      throw new Error("Cloudinary did not return a media URL");
    }

    return result.secure_url;
  } catch (error) {
    throw new ApiError(
      502,
      error.message || "Could not upload media to Cloudinary"
    );
  }
};

export const storeCampaignMedia = async (files) => {
  if (!isCloudinaryConfigured()) {
    return files.map((file) => `/uploads/${file.filename}`);
  }

  try {
    const urls = [];
    for (const file of files) {
      urls.push(await uploadFileToCloudinary(file));
    }
    await removeLocalFiles(files);
    return urls;
  } catch (error) {
    await removeLocalFiles(files);
    throw error;
  }
};
