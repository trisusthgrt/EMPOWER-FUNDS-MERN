import { createPaymentIntent } from "../services/payment.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createIntent = asyncHandler(async (req, res) => {
  const clientSecret = await createPaymentIntent(req.body.amount);
  res.status(201).json({ clientSecret });
});
