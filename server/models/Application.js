import mongoose from "mongoose";

import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  WORK_MODES,
  PRIORITIES,
} from "../utils/constants.js";

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    position: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    location: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "",
    },

    jobType: {
      type: String,
      enum: JOB_TYPES,
      default: "Full-time",
    },

    workMode: {
      type: String,
      enum: WORK_MODES,
      default: "Remote",
    },

    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: "Saved",
    },

    priority: {
      type: String,
      enum: PRIORITIES,
      default: "Medium",
    },

    salary: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    jobUrl: {
      type: String,
      trim: true,
      maxlength: 2048,
      default: "",
    },

    source: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    appliedDate: {
      type: Date,
      default: null,
    },

    interviewDate: {
      type: Date,
      default: null,
    },

    followUpDate: {
      type: Date,
      default: null,
    },

    contactName: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    contactEmail: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254,
      default: "",
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },
  },
  {
    timestamps: true,
    collection: "applications",
  }
);

applicationSchema.index({
  user: 1,
  createdAt: -1,
});

applicationSchema.index({
  user: 1,
  status: 1,
});

applicationSchema.index({
  user: 1,
  interviewDate: 1,
});

const Application = mongoose.model(
  "Application",
  applicationSchema
);

export default Application;