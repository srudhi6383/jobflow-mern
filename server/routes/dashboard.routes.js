import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  getStats,
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get("/stats", protect, getStats);

export default router;