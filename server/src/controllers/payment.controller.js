import { createPaymentIntent } from "../services/payment.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createIntent = asyncHandler(async (req, res) => {
  const payment = await createPaymentIntent(req.body.amount, req.user._id);
  res.status(201).json(payment);
});
