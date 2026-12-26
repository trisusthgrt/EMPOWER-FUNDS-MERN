import { fail, isObjectId, pass } from "./helpers.js";

export const idParamSchema = (params = {}) => {
  if (!isObjectId(params.id)) {
    return fail("A valid id is required");
  }
  return pass(params);
};
