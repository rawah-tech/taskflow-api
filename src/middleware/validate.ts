import { ApiError } from "../utils/apiError.js";
import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { ZodTypeAny } from "zod";

export function validate(schema: ZodTypeAny): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) throw new ApiError(400, "Validation error", result.error.flatten());
    req.validated = result.data;
    next();
  };
}
