import { env } from "./config/env.js";
import { connectDb, disconnectDb } from "./config/db.js";
import app from "./app.js";
import { logger } from "./utils/logger.js";

const start = async () => {
  try {
    await connectDb();
  } catch (error) {
    logger.error("Failed to connect to MongoDB", { message: error.message });
    process.exit(1);
  }

  const server = app.listen(env.port, () => {
    logger.info(`API listening on port ${env.port}`);
  });

  const shutdown = async (signal) => {
    logger.info(`Received ${signal}, shutting down`);
    server.close(async () => {
      await disconnectDb();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
};

if (!process.env.VERCEL) {
  start();
}

export default app;
