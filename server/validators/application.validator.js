import { body, param, query } from "express-validator";

import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  WORK_MODES,
  PRIORITIES,
  APPLICATION_SORT_FIELDS,
} from "../utils/constants.js";
import isISO8601 from "validator/lib/isISO8601.js";

const applicationFields = (isUpdate = false) => [
  body("company")
    .optional({ values: isUpdate ? "undefined" : undefined })
    .if(() => isUpdate)
    .isString()
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 }),

  body("position")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 }),

  body("location")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 150 }),

  body("status")
    .optional()
    .isIn(APPLICATION_STATUSES)
    .withMessage("Invalid application status"),

  body("jobType")
    .optional()
    .isIn(JOB_TYPES)
    .withMessage("Invalid job type"),

  body("workMode")
    .optional()
    .isIn(WORK_MODES)
    .withMessage("Invalid work mode"),

  body("priority")
    .optional()
    .isIn(PRIORITIES)
    .withMessage("Invalid priority"),

  body("salary")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 100 }),

  body("source")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 100 }),

  body("jobUrl")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 2048 })
    .bail()
    .custom((value) => {
      if (value === "") return true;

      try {
        const url = new URL(value);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error();
        }

        return true;
      } catch {
        throw new Error("Enter a valid HTTP or HTTPS URL");
      }
    }),

  ...["appliedDate", "interviewDate", "followUpDate"]
    .map((field) =>
      body(field)
        .optional()
        .custom((value) => {
          if (value === null) return true;

          return (
            typeof value === "string" &&
            isISO8601(value, { strict: true }) &&
            !Number.isNaN(new Date(value).getTime())
          );
        })
        .withMessage(
          `${field} must be a valid ISO date or null`
        )
        .bail()
        .customSanitizer((value) =>
          value === null ? null : new Date(value)
        )
    ),

  body("contactName")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 100 }),

  body("contactEmail")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 254 })
    .bail()
    .if((value) => value !== "")
    .isEmail()
    .withMessage("Invalid contact email"),

  body("notes")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 5000 }),
];

export const createApplicationValidator = [
  body("company")
    .isString()
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage("Company name is required"),

  body("position")
    .isString()
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage("Job position is required"),

  ...applicationFields(),
];

export const updateApplicationValidator =
  applicationFields(true);

export const applicationIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid application ID"),
];

export const listApplicationValidator = [
  query("search")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 100 }),

  query("status")
    .optional()
    .isIn(APPLICATION_STATUSES),

  query("priority")
    .optional()
    .isIn(PRIORITIES),

  query("jobType")
    .optional()
    .isIn(JOB_TYPES),

  query("workMode")
    .optional()
    .isIn(WORK_MODES),

  query("page")
    .optional()
    .isInt({ min: 1, max: 10000 })
    .bail()
    .toInt(),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .bail()
    .toInt(),

  query("sortBy")
    .optional()
    .isIn(APPLICATION_SORT_FIELDS),

  query("sortOrder")
    .optional()
    .isIn(["asc", "desc"]),
];