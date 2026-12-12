import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../services/auth.service.js";

import generateToken, {
  TOKEN_EXPIRY_SECONDS,
} from "../utils/generateToken.js";

const COOKIE_NAME = "jobflow_token";

const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
});

const sendAuthResponse = (
  res,
  statusCode,
  user,
  message
) => {
  const token = generateToken(user.id);

  res.cookie(COOKIE_NAME, token, {
    ...getCookieOptions(),
    maxAge: TOKEN_EXPIRY_SECONDS * 1000,
  });

  return res.status(statusCode).json({
    success: true,
    message,
    data: user,
  });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const user = await registerUser({
    name,
    email,
    password,
  });

  return sendAuthResponse(
    res,
    201,
    user,
    "Registration successful"
  );
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await loginUser({
    email,
    password,
  });

  return sendAuthResponse(
    res,
    200,
    user,
    "Login successful"
  );
};

export const me = async (req, res) => {
  const user = await getCurrentUser(req.user.id);

  return res.status(200).json({
    success: true,
    data: user,
  });
};

export const logout = (req, res) => {
  res.clearCookie(
    COOKIE_NAME,
    getCookieOptions()
  );

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};