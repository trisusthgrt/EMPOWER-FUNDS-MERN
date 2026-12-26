import { getStripe } from "../config/stripe.js";
import { ApiError } from "../utils/ApiError.js";

export const createPaymentIntent = async (amount) => {
  const stripe = getStripe();
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100,
    currency: "usd",
    automatic_payment_methods: {
      enabled: true,
    },
    description: "EMPOWERFUNDS DONATION",
  });

  return paymentIntent.client_secret;
};

export const verifySucceededPayment = async (paymentId) => {
  const stripe = getStripe();
  let paymentIntent;

  try {
    paymentIntent = await stripe.paymentIntents.retrieve(paymentId);
  } catch {
    throw new ApiError(400, "Invalid payment id");
  }

  if (paymentIntent.status !== "succeeded") {
    throw new ApiError(400, "Payment has not been completed");
  }

  if (!paymentIntent.amount || paymentIntent.amount < 100) {
    throw new ApiError(400, "Payment amount is invalid");
  }

  return {
    paymentId: paymentIntent.id,
    amount: paymentIntent.amount / 100,
  };
};
