import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AUTH_COOKIE_NAME } from "../constants/auth.js";
import UserModel from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

const readToken = (req) => {
  if (req.cookies?.[AUTH_COOKIE_NAME]) {
    return req.cookies[AUTH_COOKIE_NAME];
  }

  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) {
    return header.slice(7);
  }

  return null;
};

export const authenticate = async (req, _res, next) => {
  try {
    const token = readToken(req);
    if (!token) {
      throw new ApiError(401, "Unauthorized");
    }

    let decoded;
    try {
      decoded = jwt.verify(token, env.jwtSecret);
    } catch {
      throw new ApiError(401, "Unauthorized");
    }

    const user = await UserModel.findById(decoded.userId).select("-password");
    if (!user) {
      throw new ApiError(401, "Unauthorized");
    }

    if (!user.isActive) {
      throw new ApiError(401, "Account is inactive");
    }

    req.user = user;
    req.tokenPayload = decoded;
    next();
  } catch (error) {
    next(error);
  }
};
