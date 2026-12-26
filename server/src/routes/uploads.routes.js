import { Router } from "express";
import { uploadMedia } from "../controllers/upload.controller.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { uploadCampaignMedia } from "../middleware/uploadMedia.js";

const router = Router();

router.post("/", authenticate, requireAdmin, uploadCampaignMedia, uploadMedia);

export default router;
