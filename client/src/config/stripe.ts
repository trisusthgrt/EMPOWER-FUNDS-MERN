import { loadStripe } from "@stripe/stripe-js";
import { env } from "./env";

export const stripePromise = env.stripePublishableKey
  ? loadStripe(env.stripePublishableKey)
  : null;
