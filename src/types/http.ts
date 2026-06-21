import type { Request } from "express";
import type { JwtUser } from "../utils/tokens.js";

export type AuthRequest = Request & { user: JwtUser };
export type ValidatedRequest<T> = Request & { validated: T };
export type AuthValidatedRequest<T> = Request & { user: JwtUser; validated: T };
