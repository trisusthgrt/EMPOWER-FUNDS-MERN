import Stripe from "stripe";
import { env } from "./env.js";
import { ApiError } from "../utils/ApiError.js";

let stripeClient = null;

export const isStripeConfigured = () => Boolean(env.stripeSecretKey);

export const isLocalPaymentsEnabled = () =>
  !env.isProduction && !isStripeConfigured();

export const getStripe = () => {
  if (!isStripeConfigured()) {
    throw new ApiError(503, "Payments are not configured");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(env.stripeSecretKey);
  }

  return stripeClient;
};
