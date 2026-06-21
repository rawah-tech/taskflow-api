import jwt from "jsonwebtoken";
import crypto from "crypto";
import { env } from "../config/env.js";
export function signAccessToken(payload) {
    return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: env.ACCESS_TOKEN_TTL });
}
export function signRefreshToken(payload) {
    return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.REFRESH_TOKEN_TTL });
}
export function verifyAccess(token) {
    return jwt.verify(token, env.JWT_ACCESS_SECRET);
}
export function verifyRefresh(token) {
    return jwt.verify(token, env.JWT_REFRESH_SECRET);
}
export function sha256(input) {
    return crypto.createHash("sha256").update(input).digest("hex");
}
