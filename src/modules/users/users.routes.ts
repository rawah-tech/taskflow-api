import { Router } from "express";
import { auth } from "../../middleware/auth.js";
import { requireRole } from "../../middleware/requireRole.js";
import { asyncHandler } from "../../middleware/asyncHandler.js";
import { validate } from "../../middleware/validate.js";
import { userIdParamSchema } from "./users.schema.js";
import * as c from "./users.controller.js";

const router = Router();
router.use(auth, requireRole("ADMIN"));

router.get("/", asyncHandler(c.list));
router.get("/:id", validate(userIdParamSchema), asyncHandler(c.getOne));
router.delete("/:id", validate(userIdParamSchema), asyncHandler(c.remove));

export default router;
