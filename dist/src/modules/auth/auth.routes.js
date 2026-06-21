import { Router } from "express";
import rateLimit from "express-rate-limit";
import { validate } from "../../middleware/validate.js";
import { auth } from "../../middleware/auth.js";
import { asyncHandler } from "../../middleware/asyncHandler.js";
import { registerSchema, loginSchema, refreshSchema } from "./auth.schema.js";
import { register, login, refresh, logoutCtrl, me } from "./auth.controller.js";
const router = Router();
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
});
router.post("/register", authLimiter, validate(registerSchema), asyncHandler(register));
router.post("/login", authLimiter, validate(loginSchema), asyncHandler(login));
router.post("/refresh", authLimiter, validate(refreshSchema), asyncHandler(refresh));
router.post("/logout", validate(refreshSchema), asyncHandler(logoutCtrl));
router.get("/me", auth, asyncHandler(me));
export default router;
