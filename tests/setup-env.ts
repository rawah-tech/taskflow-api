import dotenv from "dotenv";

dotenv.config({ path: ".env.test" });
dotenv.config();

process.env.NODE_ENV ??= "test";
process.env.DATABASE_URL ??= "postgresql://postgres:postgres@localhost:5433/taskflow?schema=public";
process.env.JWT_ACCESS_SECRET ??= "test_access_secret";
process.env.JWT_REFRESH_SECRET ??= "test_refresh_secret";
process.env.ACCESS_TOKEN_TTL ??= "15m";
process.env.REFRESH_TOKEN_TTL ??= "7d";
process.env.CORS_ORIGIN ??= "http://localhost:5173";
