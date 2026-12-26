import { Router } from "express";
import { adminReports, userReports } from "../controllers/report.controller.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { requireSelfOrAdmin } from "../middleware/requireSelfOrAdmin.js";
import { validate } from "../middleware/validate.js";
import { idParamSchema } from "../validators/params.validator.js";

const router = Router();

router.get("/admin-reports", authenticate, requireAdmin, adminReports);
router.get(
  "/user-reports/:id",
  authenticate,
  validate(idParamSchema, "params"),
  requireSelfOrAdmin("id"),
  userReports
);

export default router;
