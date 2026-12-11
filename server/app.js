import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import "./config/env.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// Disable Express technology disclosure
app.disable("x-powered-by");

// Security headers
app.use(helmet());

// Cross-origin configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// Rate limiting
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

// Request body parsers
app.use(express.json({ limit: "100kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "100kb",
  })
);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "JobFlow API is running",
    timestamp: new Date().toISOString(),
  });
});

// Database readiness check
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

// Unknown routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

export default app;