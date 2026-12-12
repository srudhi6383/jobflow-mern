import mongoose from "mongoose";
import User from "./models/User.js";
import app from "./app.js";
import connectDB from "./config/db.js";
import { validateEnv } from "./config/env.js";
import Application from "./models/Application.js";

const PORT = Number(process.env.PORT || 5000);

const startServer = async () => {
  try {
    validateEnv();

    await connectDB();

    await Promise.all([
      User.init(),
      Application.init(),
    ]);
    const server = app.listen(PORT, () => {
      console.log(
        `JobFlow API running at http://localhost:${PORT}`
      );
    });

    server.on("error", async (error) => {
      console.error("HTTP server error:", error.message);

      try {
        await mongoose.disconnect();
      } catch (disconnectError) {
        console.error(
          "Database cleanup failed:",
          disconnectError.message
        );
      }

      process.exit(1);
    });

    let shuttingDown = false;

    const shutdown = (signal) => {
      if (shuttingDown) return;
      shuttingDown = true;

      console.log(`${signal} received. Shutting down...`);

      server.close(async () => {
        try {
          await mongoose.disconnect();
          console.log("Database connection closed");
          process.exit(0);
        } catch (error) {
          console.error("Shutdown failed:", error.message);
          process.exit(1);
        }
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));

  } catch (error) {
    console.error("Server startup failed:", error.message);

    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      console.error(
        "Database cleanup failed:",
        disconnectError.message
      );
    }

    process.exit(1);
  }
};

startServer();