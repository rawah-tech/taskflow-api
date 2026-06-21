import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { validate } from "../../middleware/validate.js";
import { asyncHandler } from "../../middleware/asyncHandler.js";
import {
  createTaskSchema,
  listTasksSchema,
  taskIdParamSchema,
  updateTaskSchema,
} from "./tasks.schema.js";
import * as c from "./tasks.controller.js";

const router = Router();
router.use(auth);

router.post("/", validate(createTaskSchema), asyncHandler(c.create));
router.get("/", validate(listTasksSchema), asyncHandler(c.list));
router.get("/:id", validate(taskIdParamSchema), asyncHandler(c.getOne));
router.patch("/:id", validate(updateTaskSchema), asyncHandler(c.update));
router.delete("/:id", validate(taskIdParamSchema), asyncHandler(c.remove));

export default router;
