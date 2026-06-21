import { ApiError } from "../utils/apiError.js";
import { verifyAccess } from "../utils/tokens.js";
export function auth(req, _res, next) {
    const h = req.headers.authorization;
    if (!h?.startsWith("Bearer "))
        throw new ApiError(401, "Missing token");
    const token = h.slice(7);
    try {
        req.user = verifyAccess(token);
        next();
    }
    catch {
        throw new ApiError(401, "Invalid/expired token");
    }
}
