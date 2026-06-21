import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { asyncHandler } from "../../middleware/asyncHandler.js";
import {
  createProjectSchema,
  listProjectsSchema,
  projectIdParamSchema,
  updateProjectSchema,
} from "./projects.schema.js";
import * as c from "./projects.controller.js";

const router = Router();
router.use(auth);

router.post("/", validate(createProjectSchema), asyncHandler(c.create));
router.get("/", validate(listProjectsSchema), asyncHandler(c.list));
router.get("/:id", validate(projectIdParamSchema), asyncHandler(c.getOne));
router.patch("/:id", validate(updateProjectSchema), asyncHandler(c.update));
router.delete("/:id", validate(projectIdParamSchema), asyncHandler(c.remove));

export default router;
