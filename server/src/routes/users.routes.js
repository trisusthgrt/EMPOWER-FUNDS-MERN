import { Router } from "express";
import {
  allUsers,
  currentUser,
  login,
  register,
  updatePassword,
} from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/authenticate.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { validate } from "../middleware/validate.js";
import {
  changePasswordSchema,
  loginSchema,
  registerSchema,
} from "../validators/auth.validator.js";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/current-user", authenticate, currentUser);
router.get("/all-users", authenticate, requireAdmin, allUsers);
router.post(
  "/change-password",
  authenticate,
  validate(changePasswordSchema),
  updatePassword
);

export default router;
