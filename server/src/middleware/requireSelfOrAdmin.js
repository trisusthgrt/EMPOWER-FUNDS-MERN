import { ApiError } from "../utils/ApiError.js";

export const requireSelfOrAdmin = (paramName = "id") => {
  return (req, _res, next) => {
    const targetId = req.params[paramName];
    const requesterId = req.user?._id?.toString();

    if (req.user?.isAdmin || requesterId === targetId) {
      return next();
    }

    return next(new ApiError(403, "You can only access your own resources"));
  };
};
