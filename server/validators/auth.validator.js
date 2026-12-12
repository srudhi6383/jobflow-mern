import { body } from "express-validator";

export const registerValidator = [
  body("name")
    .isString()
    .withMessage("Name must be a string")
    .bail()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must contain 2 to 50 characters"),

  body("email")
    .isString()
    .bail()
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address")
    .bail()
    .isLength({ max: 254 })
    .customSanitizer((email) => email.toLowerCase()),

  body("password")
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .isLength({ min: 8 })
    .withMessage("Password must contain at least 8 characters")
    .bail()
    .custom((password) => {
      if (Buffer.byteLength(password, "utf8") > 72) {
        throw new Error("Password must not exceed 72 bytes");
      }

      return true;
    }),
];

export const loginValidator = [
  body("email")
    .isString()
    .bail()
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address")
    .bail()
    .isLength({ max: 254 })
    .customSanitizer((email) => email.toLowerCase()),

  body("password")
    .isString()
    .bail()
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .custom((password) => {
      if (Buffer.byteLength(password, "utf8") > 72) {
        throw new Error("Invalid password length");
      }

      return true;
    }),
];