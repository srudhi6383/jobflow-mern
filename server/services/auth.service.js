import bcrypt from "bcryptjs";

import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

const SALT_ROUNDS = 12;

// Used to reduce login timing differences
// when an email does not exist.
const DUMMY_PASSWORD_HASH = bcrypt.hashSync(
  "jobflow-dummy-password",
  SALT_ROUNDS
);

const formatUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
});

export const registerUser = async ({
  name,
  email,
  password,
}) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(
      409,
      "An account with this email already exists"
    );
  }

  const hashedPassword = await bcrypt.hash(
    password,
    SALT_ROUNDS
  );

  try {
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return formatUser(user);
  } catch (error) {
    if (error.code === 11000) {
      throw new ApiError(
        409,
        "An account with this email already exists"
      );
    }

    throw error;
  }
};

export const loginUser = async ({
  email,
  password,
}) => {
  const user = await User.findOne({ email })
    .select("+password");

  const passwordHash =
    user?.password || DUMMY_PASSWORD_HASH;

  const isPasswordValid = await bcrypt.compare(
    password,
    passwordHash
  );

  if (!user || !isPasswordValid) {
    throw new ApiError(
      401,
      "Invalid email or password"
    );
  }

  return formatUser(user);
};

export const getCurrentUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(
      401,
      "User account no longer exists"
    );
  }

  return formatUser(user);
};