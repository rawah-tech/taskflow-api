import jwt, { type SignOptions } from "jsonwebtoken";
import crypto from "crypto";
import { env } from "../config/env.js";

export type JwtRole = "USER" | "ADMIN";
export type JwtUser = { sub: string; role: JwtRole };
type JwtExpiresIn = NonNullable<SignOptions["expiresIn"]>;

export function signAccessToken(payload: JwtUser) {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: env.ACCESS_TOKEN_TTL as JwtExpiresIn });
}

export function signRefreshToken(payload: JwtUser) {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.REFRESH_TOKEN_TTL as JwtExpiresIn });
}

export function verifyAccess(token: string) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtUser;
}

export function verifyRefresh(token: string) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtUser;
}

export function sha256(input: string) {
  return crypto.createHash("sha256").update(input).digest("hex");
}
