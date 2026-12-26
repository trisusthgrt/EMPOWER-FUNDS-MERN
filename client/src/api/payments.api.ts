import apiClient from "./client";

export const createPaymentIntent = (amount: number) =>
  apiClient.post<{ clientSecret: string }>("/api/payments/create-payment-intent", {
    amount,
  });
