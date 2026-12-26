import apiClient from "./client";

export type PaymentIntentResponse = {
  mode: "stripe" | "local";
  clientSecret: string;
  paymentId: string;
};

export const createPaymentIntent = (amount: number) =>
  apiClient.post<PaymentIntentResponse>("/api/payments/create-payment-intent", {
    amount,
  });
