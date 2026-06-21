import { ApiError } from "../utils/apiError.js";
export function requireRole(...roles) {
    return (req, _res, next) => {
        if (!req.user)
            throw new ApiError(401, "Unauthorized");
        if (!roles.includes(req.user.role))
            throw new ApiError(403, "Forbidden");
        next();
    };
}
