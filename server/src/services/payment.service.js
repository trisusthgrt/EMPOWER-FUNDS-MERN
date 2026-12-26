import { randomUUID } from "crypto";
import LocalPaymentModel from "../models/local-payment.model.js";
import {
  getStripe,
  isLocalPaymentsEnabled,
  isStripeConfigured,
} from "../config/stripe.js";
import { ApiError } from "../utils/ApiError.js";

const LOCAL_PAYMENT_PREFIX = "local_pi_";

export const isLocalPaymentId = (paymentId = "") =>
  paymentId.startsWith(LOCAL_PAYMENT_PREFIX);

export const createPaymentIntent = async (amount, userId) => {
  if (isStripeConfigured()) {
    const stripe = getStripe();
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: "usd",
      automatic_payment_methods: {
        enabled: true,
      },
      description: "EMPOWERFUNDS DONATION",
    });

    return {
      mode: "stripe",
      clientSecret: paymentIntent.client_secret,
      paymentId: paymentIntent.id,
    };
  }

  if (!isLocalPaymentsEnabled()) {
    throw new ApiError(503, "Payments are not configured");
  }

  const paymentId = `${LOCAL_PAYMENT_PREFIX}${randomUUID()}`;
  await LocalPaymentModel.create({
    paymentId,
    user: userId,
    amount,
    status: "pending",
  });

  return {
    mode: "local",
    clientSecret: paymentId,
    paymentId,
  };
};

export const verifySucceededPayment = async (paymentId, userId) => {
  if (isLocalPaymentId(paymentId)) {
    return verifyLocalPayment(paymentId, userId);
  }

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
    mode: "stripe",
  };
};

export const releaseLocalPayment = async (paymentId) => {
  if (!isLocalPaymentId(paymentId)) {
    return;
  }

  await LocalPaymentModel.findOneAndUpdate(
    { paymentId, status: "recorded" },
    { status: "pending" }
  );
};

const verifyLocalPayment = async (paymentId, userId) => {
  if (!isLocalPaymentsEnabled()) {
    throw new ApiError(400, "Invalid payment id");
  }

  const payment = await LocalPaymentModel.findOneAndUpdate(
    { paymentId, user: userId, status: "pending" },
    { status: "recorded" },
    { new: true }
  );

  if (!payment) {
    const existing = await LocalPaymentModel.findOne({ paymentId, user: userId });
    if (existing?.status === "recorded") {
      throw new ApiError(409, "This payment has already been recorded");
    }
    throw new ApiError(400, "Invalid payment id");
  }

  if (!payment.amount || payment.amount < 1) {
    await releaseLocalPayment(paymentId);
    throw new ApiError(400, "Payment amount is invalid");
  }

  return {
    paymentId: payment.paymentId,
    amount: payment.amount,
    mode: "local",
  };
};
