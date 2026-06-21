import { env } from "./env.js";
const serverUrl = env.API_BASE_URL.replace(/\/+$/, "");
const tags = [
    { name: "Health", description: "Service status and uptime checks." },
    { name: "Auth", description: "Authentication and token lifecycle endpoints." },
    { name: "Users", description: "Admin user management endpoints." },
    { name: "Projects", description: "Project planning and organization endpoints." },
    { name: "Tasks", description: "Task CRUD and workflow management endpoints." },
];
const bearerSecurity = [{ bearerAuth: [] }];
const jsonContent = (schema) => ({
    "application/json": { schema },
});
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
        OkResponse: {
            type: "object",
            required: ["ok"],
            properties: {
                ok: { type: "boolean", example: true },
            },
        },
        ApiError: {
            type: "object",
            required: ["message"],
            properties: {
                message: { type: "string", example: "Invalid request payload." },
                details: { type: "object", nullable: true, additionalProperties: true },
            },
        },
        User: {
            type: "object",
            required: ["id", "email", "role"],
            properties: {
                id: { type: "string", example: "clx0000000000000000000000" },
                email: { type: "string", format: "email", example: "user@taskflow.dev" },
                name: { type: "string", nullable: true, example: "TaskFlow User" },
                role: { type: "string", enum: ["USER", "ADMIN"], example: "USER" },
                createdAt: { type: "string", format: "date-time" },
            },
        },
        RegisterRequest: {
            type: "object",
            required: ["email", "password"],
            properties: {
                email: { type: "string", format: "email", example: "user@taskflow.dev" },
                password: { type: "string", minLength: 8, example: "UserPass123!" },
                name: { type: "string", minLength: 2, example: "TaskFlow User" },
            },
        },
        LoginRequest: {
            type: "object",
            required: ["email", "password"],
            properties: {
                email: { type: "string", format: "email", example: "user@taskflow.dev" },
                password: { type: "string", example: "UserPass123!" },
            },
        },
        RefreshRequest: {
            type: "object",
            required: ["refreshToken"],
            properties: {
                refreshToken: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." },
            },
        },
        TokenPair: {
            type: "object",
            required: ["accessToken", "refreshToken"],
            properties: {
                accessToken: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." },
                refreshToken: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." },
            },
        },
        Project: {
            type: "object",
            required: ["id", "name", "ownerId", "createdAt", "updatedAt"],
            properties: {
                id: { type: "string", example: "clx0000000000000000000001" },
                name: { type: "string", example: "Website redesign" },
                description: { type: "string", nullable: true, example: "Launch planning and delivery." },
                ownerId: { type: "string", example: "clx0000000000000000000000" },
                createdAt: { type: "string", format: "date-time" },
                updatedAt: { type: "string", format: "date-time" },
            },
        },
        ProjectList: {
            type: "object",
            required: ["items", "total", "page", "limit", "pages"],
            properties: {
                items: { type: "array", items: { $ref: "#/components/schemas/Project" } },
                total: { type: "integer", example: 1 },
                page: { type: "integer", example: 1 },
                limit: { type: "integer", example: 10 },
                pages: { type: "integer", example: 1 },
            },
        },
        CreateProjectRequest: {
            type: "object",
            required: ["name"],
            properties: {
                name: { type: "string", minLength: 2, example: "Website redesign" },
                description: { type: "string", maxLength: 500, example: "Launch planning and delivery." },
            },
        },
        UpdateProjectRequest: {
            type: "object",
            properties: {
                name: { type: "string", minLength: 2, example: "Website launch" },
                description: { type: "string", maxLength: 500, example: "Updated description." },
            },
        },
        Task: {
            type: "object",
            required: ["id", "title", "status", "projectId", "createdAt", "updatedAt"],
            properties: {
                id: { type: "string", example: "clx0000000000000000000002" },
                title: { type: "string", example: "Create wireframes" },
                description: { type: "string", nullable: true, example: "Draft the core screens." },
                status: { type: "string", enum: ["TODO", "IN_PROGRESS", "DONE"], example: "TODO" },
                projectId: { type: "string", example: "clx0000000000000000000001" },
                assigneeId: { type: "string", nullable: true, example: "clx0000000000000000000000" },
                createdAt: { type: "string", format: "date-time" },
                updatedAt: { type: "string", format: "date-time" },
            },
        },
        TaskList: {
            type: "object",
            required: ["items", "total", "page", "limit", "pages"],
            properties: {
                items: { type: "array", items: { $ref: "#/components/schemas/Task" } },
                total: { type: "integer", example: 1 },
                page: { type: "integer", example: 1 },
                limit: { type: "integer", example: 10 },
                pages: { type: "integer", example: 1 },
            },
        },
        CreateTaskRequest: {
            type: "object",
            required: ["projectId", "title"],
            properties: {
                projectId: { type: "string", example: "clx0000000000000000000001" },
                title: { type: "string", minLength: 2, example: "Create wireframes" },
                description: { type: "string", maxLength: 1000, example: "Draft the core screens." },
                assigneeId: { type: "string", example: "clx0000000000000000000000" },
                status: { type: "string", enum: ["TODO", "IN_PROGRESS", "DONE"], example: "TODO" },
            },
        },
        UpdateTaskRequest: {
            type: "object",
            properties: {
                title: { type: "string", minLength: 2, example: "Create final wireframes" },
                description: { type: "string", maxLength: 1000, example: "Updated task detail." },
                status: { type: "string", enum: ["TODO", "IN_PROGRESS", "DONE"], example: "IN_PROGRESS" },
                assigneeId: { type: "string", nullable: true, example: "clx0000000000000000000000" },
            },
        },
    },
    responses: {
        BadRequest: {
            description: "Request validation failed.",
            content: jsonContent({ $ref: "#/components/schemas/ApiError" }),
        },
        Unauthorized: {
            description: "Authentication is required or token is invalid.",
            content: jsonContent({ $ref: "#/components/schemas/ApiError" }),
        },
        Forbidden: {
            description: "Authenticated user is not allowed to perform this action.",
            content: jsonContent({ $ref: "#/components/schemas/ApiError" }),
        },
        NotFound: {
            description: "Requested resource was not found.",
            content: jsonContent({ $ref: "#/components/schemas/ApiError" }),
        },
        Conflict: {
            description: "Request conflicts with current resource state.",
            content: jsonContent({ $ref: "#/components/schemas/ApiError" }),
        },
        TooManyRequests: {
            description: "Rate limit exceeded.",
            content: jsonContent({ $ref: "#/components/schemas/ApiError" }),
        },
        InternalServerError: {
            description: "Unexpected server error.",
            content: jsonContent({ $ref: "#/components/schemas/ApiError" }),
        },
    },
};
const idParam = {
    name: "id",
    in: "path",
    required: true,
    schema: { type: "string" },
};
const paginationParams = [
    { name: "page", in: "query", required: false, schema: { type: "integer", minimum: 1, default: 1 } },
    { name: "limit", in: "query", required: false, schema: { type: "integer", minimum: 1, maximum: 100, default: 10 } },
];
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
                responses: {
                    200: {
                        description: "Service is healthy.",
                        content: jsonContent({ $ref: "#/components/schemas/HealthResponse" }),
                    },
                },
            },
        },
        "/auth/register": {
            post: {
                tags: ["Auth"],
                summary: "Register a user",
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/RegisterRequest" }),
                },
                responses: {
                    201: {
                        description: "User registered.",
                        content: jsonContent({
                            type: "object",
                            required: ["user"],
                            properties: { user: { $ref: "#/components/schemas/User" } },
                        }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    409: { $ref: "#/components/responses/Conflict" },
                    429: { $ref: "#/components/responses/TooManyRequests" },
                },
            },
        },
        "/auth/login": {
            post: {
                tags: ["Auth"],
                summary: "Login",
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/LoginRequest" }),
                },
                responses: {
                    200: {
                        description: "Authentication tokens.",
                        content: jsonContent({ $ref: "#/components/schemas/TokenPair" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    429: { $ref: "#/components/responses/TooManyRequests" },
                },
            },
        },
        "/auth/refresh": {
            post: {
                tags: ["Auth"],
                summary: "Rotate refresh token",
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/RefreshRequest" }),
                },
                responses: {
                    200: {
                        description: "Rotated authentication tokens.",
                        content: jsonContent({ $ref: "#/components/schemas/TokenPair" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    429: { $ref: "#/components/responses/TooManyRequests" },
                },
            },
        },
        "/auth/logout": {
            post: {
                tags: ["Auth"],
                summary: "Logout",
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/RefreshRequest" }),
                },
                responses: {
                    200: {
                        description: "Refresh token revoked.",
                        content: jsonContent({ $ref: "#/components/schemas/OkResponse" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                },
            },
        },
        "/auth/me": {
            get: {
                tags: ["Auth"],
                summary: "Get current token user",
                security: bearerSecurity,
                responses: {
                    200: {
                        description: "Current authenticated JWT subject.",
                        content: jsonContent({
                            type: "object",
                            required: ["user"],
                            properties: { user: { $ref: "#/components/schemas/User" } },
                        }),
                    },
                    401: { $ref: "#/components/responses/Unauthorized" },
                },
            },
        },
        "/users": {
            get: {
                tags: ["Users"],
                summary: "List users",
                security: bearerSecurity,
                responses: {
                    200: {
                        description: "Users.",
                        content: jsonContent({ type: "array", items: { $ref: "#/components/schemas/User" } }),
                    },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                },
            },
        },
        "/users/{id}": {
            get: {
                tags: ["Users"],
                summary: "Get user",
                security: bearerSecurity,
                parameters: [idParam],
                responses: {
                    200: {
                        description: "User.",
                        content: jsonContent({ $ref: "#/components/schemas/User" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
            delete: {
                tags: ["Users"],
                summary: "Delete user",
                security: bearerSecurity,
                parameters: [idParam],
                responses: {
                    200: {
                        description: "User deleted.",
                        content: jsonContent({ $ref: "#/components/schemas/OkResponse" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                    404: { $ref: "#/components/responses/NotFound" },
                    409: { $ref: "#/components/responses/Conflict" },
                },
            },
        },
        "/projects": {
            get: {
                tags: ["Projects"],
                summary: "List projects",
                security: bearerSecurity,
                parameters: [
                    ...paginationParams,
                    { name: "search", in: "query", required: false, schema: { type: "string" } },
                ],
                responses: {
                    200: {
                        description: "Projects.",
                        content: jsonContent({ $ref: "#/components/schemas/ProjectList" }),
                    },
                    401: { $ref: "#/components/responses/Unauthorized" },
                },
            },
            post: {
                tags: ["Projects"],
                summary: "Create project",
                security: bearerSecurity,
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/CreateProjectRequest" }),
                },
                responses: {
                    201: {
                        description: "Project created.",
                        content: jsonContent({ $ref: "#/components/schemas/Project" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                },
            },
        },
        "/projects/{id}": {
            get: {
                tags: ["Projects"],
                summary: "Get project",
                security: bearerSecurity,
                parameters: [idParam],
                responses: {
                    200: {
                        description: "Project.",
                        content: jsonContent({ $ref: "#/components/schemas/Project" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
            patch: {
                tags: ["Projects"],
                summary: "Update project",
                security: bearerSecurity,
                parameters: [idParam],
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/UpdateProjectRequest" }),
                },
                responses: {
                    200: {
                        description: "Project updated.",
                        content: jsonContent({ $ref: "#/components/schemas/Project" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
            delete: {
                tags: ["Projects"],
                summary: "Delete project",
                security: bearerSecurity,
                parameters: [idParam],
                responses: {
                    200: {
                        description: "Project deleted.",
                        content: jsonContent({ $ref: "#/components/schemas/OkResponse" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
        },
        "/tasks": {
            get: {
                tags: ["Tasks"],
                summary: "List tasks",
                security: bearerSecurity,
                parameters: [
                    ...paginationParams,
                    { name: "projectId", in: "query", required: false, schema: { type: "string" } },
                    { name: "assigneeId", in: "query", required: false, schema: { type: "string" } },
                    {
                        name: "status",
                        in: "query",
                        required: false,
                        schema: { type: "string", enum: ["TODO", "IN_PROGRESS", "DONE"] },
                    },
                ],
                responses: {
                    200: {
                        description: "Tasks.",
                        content: jsonContent({ $ref: "#/components/schemas/TaskList" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                },
            },
            post: {
                tags: ["Tasks"],
                summary: "Create task",
                security: bearerSecurity,
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/CreateTaskRequest" }),
                },
                responses: {
                    201: {
                        description: "Task created.",
                        content: jsonContent({ $ref: "#/components/schemas/Task" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
        },
        "/tasks/{id}": {
            get: {
                tags: ["Tasks"],
                summary: "Get task",
                security: bearerSecurity,
                parameters: [idParam],
                responses: {
                    200: {
                        description: "Task.",
                        content: jsonContent({ $ref: "#/components/schemas/Task" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
            patch: {
                tags: ["Tasks"],
                summary: "Update task",
                security: bearerSecurity,
                parameters: [idParam],
                requestBody: {
                    required: true,
                    content: jsonContent({ $ref: "#/components/schemas/UpdateTaskRequest" }),
                },
                responses: {
                    200: {
                        description: "Task updated.",
                        content: jsonContent({ $ref: "#/components/schemas/Task" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
            delete: {
                tags: ["Tasks"],
                summary: "Delete task",
                security: bearerSecurity,
                parameters: [idParam],
                responses: {
                    200: {
                        description: "Task deleted.",
                        content: jsonContent({ $ref: "#/components/schemas/OkResponse" }),
                    },
                    400: { $ref: "#/components/responses/BadRequest" },
                    401: { $ref: "#/components/responses/Unauthorized" },
                    403: { $ref: "#/components/responses/Forbidden" },
                    404: { $ref: "#/components/responses/NotFound" },
                },
            },
        },
    },
    components,
};
