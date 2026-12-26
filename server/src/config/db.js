import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

let connectionPromise = null;

export const connectDb = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!connectionPromise) {
    mongoose.set("strictQuery", true);
    connectionPromise = mongoose
      .connect(env.databaseUrl)
      .then(() => {
        logger.info("Connected to MongoDB");
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;
};

export const disconnectDb = async () => {
  connectionPromise = null;
  await mongoose.disconnect();
};
