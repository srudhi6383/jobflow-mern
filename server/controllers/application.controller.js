import { matchedData } from "express-validator";

import * as applicationService
  from "../services/application.service.js";

export const create = async (req, res) => {
  const data = matchedData(req, {
    locations: ["body"],
  });

  const application =
    await applicationService.createApplication(
      req.user.id,
      data
    );

  return res.status(201).json({
    success: true,
    message: "Application created successfully",
    data: application,
  });
};

export const getAll = async (req, res) => {
  const options = matchedData(req, {
    locations: ["query"],
  });

  const result =
    await applicationService.getApplications(
      req.user.id,
      options
    );

  return res.status(200).json({
    success: true,
    data: result.applications,
    pagination: result.pagination,
  });
};

export const getOne = async (req, res) => {
  const application =
    await applicationService.getApplicationById(
      req.user.id,
      req.params.id
    );

  return res.status(200).json({
    success: true,
    data: application,
  });
};

export const update = async (req, res) => {
  const data = matchedData(req, {
    locations: ["body"],
    includeOptionals: false,
  });

  const application =
    await applicationService.updateApplication(
      req.user.id,
      req.params.id,
      data
    );

  return res.status(200).json({
    success: true,
    message: "Application updated successfully",
    data: application,
  });
};

export const remove = async (req, res) => {
  await applicationService.deleteApplication(
    req.user.id,
    req.params.id
  );

  return res.status(200).json({
    success: true,
    message: "Application deleted successfully",
  });
};