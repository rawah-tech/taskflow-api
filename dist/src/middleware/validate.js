import { ApiError } from "../utils/apiError.js";
export function validate(schema) {
    return (req, _res, next) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });
        if (!result.success)
            throw new ApiError(400, "Validation error", result.error.flatten());
        req.validated = result.data;
        next();
    };
}
