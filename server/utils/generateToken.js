import jwt from "jsonwebtoken";

export const TOKEN_EXPIRY_SECONDS = 7 * 24 * 60 * 60;

const generateToken = (userId) => {
  return jwt.sign(
    {
      sub: userId.toString(),
    },
    process.env.JWT_SECRET,
    {
      expiresIn: TOKEN_EXPIRY_SECONDS,
      algorithm: "HS256",
      issuer: "jobflow",
      audience: "jobflow-client",
    }
  );
};

export default generateToken;