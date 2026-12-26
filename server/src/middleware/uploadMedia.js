import fs from "fs";
import multer from "multer";
import path from "path";
import {
  MAX_UPLOAD_FILES,
  MAX_VIDEO_SIZE_BYTES,
  UPLOADS_DIR,
  ensureUploadsDir,
  getMaxSizeForType,
  isAllowedMediaType,
} from "../config/uploads.js";
import { ApiError } from "../utils/ApiError.js";

ensureUploadsDir();

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const safeExtension = extension.replace(/[^\w.]/g, "");
    cb(null, `${Date.now()}-${crypto.randomUUID()}${safeExtension}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: MAX_VIDEO_SIZE_BYTES,
    files: MAX_UPLOAD_FILES,
  },
  fileFilter: (_req, file, cb) => {
    if (!isAllowedMediaType(file.mimetype)) {
      cb(new ApiError(400, "Only JPG, PNG, WEBP, GIF, MP4, WEBM, and MOV files are allowed"));
      return;
    }
    cb(null, true);
  },
});

export const uploadCampaignMedia = (req, res, next) => {
  upload.array("files", MAX_UPLOAD_FILES)(req, res, (error) => {
    if (!error) {
      const oversized = (req.files || []).find(
        (file) => file.size > getMaxSizeForType(file.mimetype)
      );

      if (oversized) {
        for (const file of req.files || []) {
          fs.unlink(file.path, () => {});
        }
        return next(
          new ApiError(
            400,
            oversized.mimetype.startsWith("video/")
              ? "Each video must be 50MB or smaller"
              : "Each image must be 5MB or smaller"
          )
        );
      }

      return next();
    }

    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return next(new ApiError(400, "Each video must be 50MB or smaller"));
      }
      if (error.code === "LIMIT_FILE_COUNT") {
        return next(new ApiError(400, `You can upload up to ${MAX_UPLOAD_FILES} files`));
      }
      return next(new ApiError(400, error.message));
    }

    return next(error);
  });
};
