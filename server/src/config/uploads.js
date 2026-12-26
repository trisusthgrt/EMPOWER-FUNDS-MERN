import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const UPLOADS_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "empowerfunds-uploads")
  : path.resolve(__dirname, "../../uploads");
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const MAX_VIDEO_SIZE_BYTES = 50 * 1024 * 1024;
export const MAX_UPLOAD_FILES = 8;

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

export const ensureUploadsDir = () => {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
};

export const isAllowedMediaType = (mimeType) =>
  ALLOWED_IMAGE_TYPES.includes(mimeType) || ALLOWED_VIDEO_TYPES.includes(mimeType);

export const getMaxSizeForType = (mimeType) =>
  ALLOWED_VIDEO_TYPES.includes(mimeType) ? MAX_VIDEO_SIZE_BYTES : MAX_IMAGE_SIZE_BYTES;
