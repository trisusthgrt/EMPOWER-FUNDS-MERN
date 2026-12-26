import { Router } from "express";
import {
  create,
  getAll,
  getById,
  remove,
  update,
} from "../controllers/campaign.controller.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { validate } from "../middleware/validate.js";
import {
  createCampaignSchema,
  updateCampaignSchema,
} from "../validators/campaign.validator.js";
import { idParamSchema } from "../validators/params.validator.js";

const router = Router();

router.post("/create", authenticate, requireAdmin, validate(createCampaignSchema), create);
router.put(
  "/update/:id",
  authenticate,
  requireAdmin,
  validate(idParamSchema, "params"),
  validate(updateCampaignSchema),
  update
);
router.delete(
  "/delete/:id",
  authenticate,
  requireAdmin,
  validate(idParamSchema, "params"),
  remove
);
router.get("/get-all", authenticate, getAll);
router.get("/get/:id", authenticate, validate(idParamSchema, "params"), getById);

export default router;
