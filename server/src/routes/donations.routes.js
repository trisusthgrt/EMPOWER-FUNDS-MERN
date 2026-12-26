import { Router } from "express";
import {
  create,
  getAll,
  getByCampaign,
  getByUser,
} from "../controllers/donation.controller.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireSelfOrAdmin } from "../middleware/requireSelfOrAdmin.js";
import { validate } from "../middleware/validate.js";
import { createDonationSchema } from "../validators/donation.validator.js";
import { idParamSchema } from "../validators/params.validator.js";

const router = Router();

router.post("/create", authenticate, validate(createDonationSchema), create);
router.get("/get-all", authenticate, requireAdmin, getAll);
router.get(
  "/get-donations-by-campaign/:id",
  authenticate,
  requireAdmin,
  validate(idParamSchema, "params"),
  getByCampaign
);
router.get(
  "/get-donations-by-user/:id",
  authenticate,
  validate(idParamSchema, "params"),
  requireSelfOrAdmin("id"),
  getByUser
);

export default router;
