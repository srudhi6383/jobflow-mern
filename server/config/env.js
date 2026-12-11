import dotenv from "dotenv";

dotenv.config({ quiet: true });

export const validateEnv = () => {
  const requiredVariables = [
    "MONGO_URI",
    "JWT_SECRET",
    "CLIENT_URL",
  ];

  const missingVariables = requiredVariables.filter(
    (key) => !process.env[key]?.trim()
  );

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing environment variables: ${missingVariables.join(", ")}`
    );
  }

  // Validate server port
  const port = Number(process.env.PORT || 5000);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid PORT configuration");
  }

  // Validate MongoDB connection string format
  const mongoUri = process.env.MONGO_URI;

  if (
    !mongoUri.startsWith("mongodb://") &&
    !mongoUri.startsWith("mongodb+srv://")
  ) {
    throw new Error("Invalid MONGO_URI configuration");
  }

  // Validate JWT secret length
  if (process.env.JWT_SECRET.length < 32) {
    throw new Error(
      "JWT_SECRET must contain at least 32 characters"
    );
  }

  // Validate client origin
  try {
    const clientUrl = new URL(process.env.CLIENT_URL);

    if (
      !["http:", "https:"].includes(clientUrl.protocol) ||
      clientUrl.origin !== process.env.CLIENT_URL
    ) {
      throw new Error("Invalid origin");
    }
  } catch {
    throw new Error(
      "CLIENT_URL must be a valid HTTP or HTTPS origin"
    );
  }

  // Validate application environment
  const allowedEnvironments = [
    "development",
    "production",
    "test",
  ];

  if (
    process.env.NODE_ENV &&
    !allowedEnvironments.includes(process.env.NODE_ENV)
  ) {
    throw new Error("Invalid NODE_ENV configuration");
  }
};