import express from "express";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.js";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../controllers/application.controller.js";

import {
  createApplicationValidator,
  updateApplicationValidator,
  applicationIdValidator,
  listApplicationValidator,
} from "../validators/application.validator.js";

const router = express.Router();

// All application routes require authentication
router.use(protect);

router
  .route("/")
  .post(
    createApplicationValidator,
    validate,
    create
  )
  .get(
    listApplicationValidator,
    validate,
    getAll
  );

router
  .route("/:id")
  .get(
    applicationIdValidator,
    validate,
    getOne
  )
  .patch(
    applicationIdValidator,
    updateApplicationValidator,
    validate,
    update
  )
  .delete(
    applicationIdValidator,
    validate,
    remove
  );

export default router;