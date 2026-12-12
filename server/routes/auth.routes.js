import express from "express";
import { rateLimit } from "express-rate-limit";

import {
  register,
  login,
  logout,
  me,
} from "../controllers/auth.controller.js";

import {
  registerValidator,
  loginValidator,
} from "../validators/auth.validator.js";

import validate from "../middleware/validate.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many authentication attempts. Please try again later.",
  },
});

router.post(
  "/register",
  authLimiter,
  registerValidator,
  validate,
  register
);

router.post(
  "/login",
  authLimiter,
  loginValidator,
  validate,
  login
);

router.get("/me", protect, me);

router.post("/logout", logout);

export default router;