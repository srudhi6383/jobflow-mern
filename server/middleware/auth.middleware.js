import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

const protect = async (req, res, next) => {
  const token = req.cookies?.jobflow_token;

  if (!token) {
    return next(
      new ApiError(401, "Authentication required")
    );
  }

  let decoded;

  try {
    decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"],
        issuer: "jobflow",
        audience: "jobflow-client",
      }
    );
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(
        new ApiError(
          401,
          "Session expired. Please log in again"
        )
      );
    }

    return next(
      new ApiError(
        401,
        "Invalid authentication token"
      )
    );
  }

  if (
    typeof decoded.sub !== "string" ||
    !mongoose.isObjectIdOrHexString(decoded.sub)
  ) {
    return next(
      new ApiError(
        401,
        "Invalid authentication token"
      )
    );
  }

  const userExists = await User.exists({
    _id: decoded.sub,
  });

  if (!userExists) {
    return next(
      new ApiError(
        401,
        "User account no longer exists"
      )
    );
  }

  req.user = {
    id: decoded.sub,
  };

  next();
};

export default protect;