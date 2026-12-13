import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";

import "./config/env.js";

import authRoutes from "./routes/auth.routes.js";
import csrfProtection from "./middleware/csrf.middleware.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import applicationRoutes from "./routes/application.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", limiter);

app.use(express.json({ limit: "100kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "100kb",
  })
);

app.use(cookieParser());

// Protect state-changing API requests
app.use("/api", csrfProtection);

// Application health
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "JobFlow API is running",
    timestamp: new Date().toISOString(),
  });
});

// Database readiness
app.get("/api/health/db", async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "Database is unavailable",
    });
  }

  try {
    await mongoose.connection.db.command({
      ping: 1,
    });

    return res.status(200).json({
      success: true,
      message: "Database is healthy",
    });
  } catch {
    return res.status(503).json({
      success: false,
      message: "Database is unavailable",
    });
  }
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;