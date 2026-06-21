import { ApiError } from "../utils/apiError.js";
export const errorMiddleware = (err, _req, res, _next) => {
    void _next;
    const status = err instanceof ApiError ? err.status : 500;
    const message = err instanceof ApiError ? err.message : "Internal server error";
    const details = err instanceof ApiError ? err.details : undefined;
    if (status >= 500)
        console.error(err);
    res.status(status).json({ message, details });
};
