import { ApiError } from "../utils/apiError.js";
import type { JwtRole } from "../utils/tokens.js";
import type { NextFunction, Request, RequestHandler, Response } from "express";

export function requireRole(...roles: JwtRole[]): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) throw new ApiError(401, "Unauthorized");
    if (!roles.includes(req.user.role)) throw new ApiError(403, "Forbidden");
    next();
  };
}
