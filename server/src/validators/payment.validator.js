import { fail, pass, toNumber } from "./helpers.js";

export const createPaymentIntentSchema = (body = {}) => {
  const amount = toNumber(body.amount);
  if (!amount || amount < 1) {
    return fail("Amount must be at least 1");
  }

  return pass({
    amount: Math.round(amount),
  });
};
