import { ApiError } from "../utils/ApiError.js";

export const validate = (schema, source = "body") => {
  return (req, _res, next) => {
    const result = schema(req[source]);
    if (!result.ok) {
      return next(new ApiError(400, result.message));
    }
    req[source] = result.value;
    next();
  };
};
