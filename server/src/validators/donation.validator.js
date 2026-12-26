import { fail, isObjectId, pass } from "./helpers.js";

export const createDonationSchema = (body = {}) => {
  if (!isObjectId(body.campaign)) {
    return fail("A valid campaign id is required");
  }
  if (typeof body.paymentId !== "string" || !body.paymentId.trim()) {
    return fail("Payment id is required");
  }

  return pass({
    campaign: body.campaign,
    paymentId: body.paymentId.trim(),
    message: typeof body.message === "string" ? body.message.trim() : "",
  });
};
