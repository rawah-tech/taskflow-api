import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { auth } from "../../middleware/auth.js";
import { asyncHandler } from "../../middleware/asyncHandler.js";
import { registerSchema, loginSchema, refreshSchema } from "./auth.schema.js";
import { register, login, refresh, logoutCtrl, me } from "./auth.controller.js";

const router = Router();

router.post("/register", validate(registerSchema), asyncHandler(register));
router.post("/login", validate(loginSchema), asyncHandler(login));
router.post("/refresh", validate(refreshSchema), asyncHandler(refresh));
router.post("/logout", validate(refreshSchema), asyncHandler(logoutCtrl));
router.get("/me", auth, asyncHandler(me));

export default router;
