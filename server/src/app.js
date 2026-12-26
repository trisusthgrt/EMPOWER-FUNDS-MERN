import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { corsOptions } from "./config/cors.js";
import { connectDb } from "./config/db.js";
import { UPLOADS_DIR, ensureUploadsDir } from "./config/uploads.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import campaignRoutes from "./routes/campaigns.routes.js";
import donationRoutes from "./routes/donations.routes.js";
import paymentRoutes from "./routes/payments.routes.js";
import reportRoutes from "./routes/reports.routes.js";
import uploadRoutes from "./routes/uploads.routes.js";
import userRoutes from "./routes/users.routes.js";

ensureUploadsDir();

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(async (_req, _res, next) => {
  try {
    await connectDb();
    next();
  } catch (error) {
    next(error);
  }
});
app.use("/uploads", express.static(UPLOADS_DIR));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/users", userRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/uploads", uploadRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
