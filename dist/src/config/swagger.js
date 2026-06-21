import { env } from "./env.js";
const serverUrl = env.API_BASE_URL.replace(/\/+$/, "");
const tags = [
    { name: "Health", description: "Service status and uptime checks." },
    { name: "Auth", description: "Authentication and token lifecycle endpoints." },
    { name: "Users", description: "User profile and account endpoints." },
    { name: "Projects", description: "Project planning and organization endpoints." },
    { name: "Tasks", description: "Task CRUD and workflow management endpoints." },
];
const components = {
    securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    schemas: {
        HealthResponse: {
            type: "object",
            required: ["status"],
            properties: {
                status: { type: "string", example: "ok" },
            },
        },
        ApiError: {
            type: "object",
            required: ["message"],
            properties: {
                message: { type: "string", example: "Invalid request payload." },
                details: {
                    type: "array",
                    items: { type: "string" },
                    example: ["title is required"],
                },
            },
        },
    },
    responses: {
        BadRequest: {
            description: "Request validation failed.",
            content: {
                "application/json": {
                    schema: { $ref: "#/components/schemas/ApiError" },
                },
            },
        },
        Unauthorized: {
            description: "Authentication is required or token is invalid.",
            content: {
                "application/json": {
                    schema: { $ref: "#/components/schemas/ApiError" },
                },
            },
        },
        Forbidden: {
            description: "Authenticated user is not allowed to perform this action.",
            content: {
                "application/json": {
                    schema: { $ref: "#/components/schemas/ApiError" },
                },
            },
        },
        NotFound: {
            description: "Requested resource was not found.",
            content: {
                "application/json": {
                    schema: { $ref: "#/components/schemas/ApiError" },
                },
            },
        },
        InternalServerError: {
            description: "Unexpected server error.",
            content: {
                "application/json": {
                    schema: { $ref: "#/components/schemas/ApiError" },
                },
            },
        },
    },
};
export const openApiSpec = {
    openapi: "3.0.0",
    info: {
        title: "TaskFlow API",
        version: "1.0.0",
        description: "REST API for TaskFlow authentication and task management.",
    },
    servers: [{ url: serverUrl, description: `${env.NODE_ENV} server` }],
    tags,
    paths: {
        "/health": {
            get: {
                tags: ["Health"],
                summary: "Health check",
                description: "Returns API availability status.",
                responses: {
                    200: {
                        description: "Service is healthy.",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/HealthResponse" },
                            },
                        },
                    },
                },
            },
        },
    },
    components,
};
