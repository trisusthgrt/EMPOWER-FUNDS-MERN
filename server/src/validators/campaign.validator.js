import { CAMPAIGN_CATEGORIES, CAMPAIGN_WRITE_FIELDS } from "../constants/campaign.js";
import { pick } from "../utils/pick.js";
import { fail, isNonEmptyString, pass, toBoolean, toNumber } from "./helpers.js";

const validateCampaignFields = (body, { partial = false } = {}) => {
  const value = pick(body, CAMPAIGN_WRITE_FIELDS);

  if (!partial || value.name !== undefined) {
    if (!isNonEmptyString(value.name)) {
      return fail("Campaign name is required");
    }
    value.name = value.name.trim();
  }

  if (!partial || value.description !== undefined) {
    if (!isNonEmptyString(value.description)) {
      return fail("Campaign description is required");
    }
    value.description = value.description.trim();
  }

  if (!partial || value.organizer !== undefined) {
    if (!isNonEmptyString(value.organizer)) {
      return fail("Organizer is required");
    }
    value.organizer = value.organizer.trim();
  }

  if (!partial || value.targetAmount !== undefined) {
    const targetAmount = toNumber(value.targetAmount);
    if (!targetAmount || targetAmount <= 0) {
      return fail("Target amount must be greater than 0");
    }
    value.targetAmount = targetAmount;
  }

  if (!partial || value.startDate !== undefined) {
    if (!isNonEmptyString(value.startDate)) {
      return fail("Start date is required");
    }
  }

  if (!partial || value.endDate !== undefined) {
    if (!isNonEmptyString(value.endDate)) {
      return fail("End date is required");
    }
  }

  if (!partial || value.category !== undefined) {
    if (!CAMPAIGN_CATEGORIES.includes(value.category)) {
      return fail("A valid category is required");
    }
  }

  if (value.images !== undefined) {
    if (!Array.isArray(value.images) || value.images.some((image) => typeof image !== "string")) {
      return fail("Images must be an array of URLs");
    }
  }

  if (value.isActive !== undefined) {
    value.isActive = toBoolean(value.isActive);
  }

  if (value.showDonarsInCampaignPage !== undefined) {
    value.showDonarsInCampaignPage = toBoolean(value.showDonarsInCampaignPage);
  }

  return pass(value);
};

export const createCampaignSchema = (body = {}) =>
  validateCampaignFields(body, { partial: false });

export const updateCampaignSchema = (body = {}) =>
  validateCampaignFields(body, { partial: true });
