import { Router } from "express";
import { createIntent } from "../controllers/payment.controller.js";
import { authenticate } from "../middleware/authenticate.js";
import { validate } from "../middleware/validate.js";
import { createPaymentIntentSchema } from "../validators/payment.validator.js";

const router = Router();

router.post(
  "/create-payment-intent",
  authenticate,
  validate(createPaymentIntentSchema),
  createIntent
);

export default router;
