import ApiError from "../utils/ApiError.js";

const csrfProtection = (req, res, next) => {
  const safeMethods = [
    "GET",
    "HEAD",
    "OPTIONS",
  ];

  if (safeMethods.includes(req.method)) {
    return next();
  }

  const origin = req.get("Origin");

  if (
    origin &&
    origin !== process.env.CLIENT_URL
  ) {
    return next(
      new ApiError(
        403,
        "Request origin is not allowed"
      )
    );
  }

  if (
    req.get("X-JobFlow-Request") !== "true"
  ) {
    return next(
      new ApiError(
        403,
        "Missing required request header"
      )
    );
  }

  next();
};

export default csrfProtection;