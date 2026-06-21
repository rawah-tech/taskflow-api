import dotenv from "dotenv";
import { z } from "zod";
dotenv.config();
function parseDurationToMs(input, name) {
    const match = /^(\d+)([smhd])$/.exec(input.trim());
    if (!match)
        throw new Error(`Invalid ${name}: "${input}". Use formats like 15m, 7d, 30s.`);
    const amount = Number(match[1]);
    const unit = match[2];
    const unitMs = {
        s: 1_000,
        m: 60_000,
        h: 3_600_000,
        d: 86_400_000,
    };
    return amount * unitMs[unit];
}
function parseOptionalBoolean(input, name) {
    if (input === undefined)
        return undefined;
    const value = input.trim().toLowerCase();
    if (["1", "true", "yes", "on"].includes(value))
        return true;
    if (["0", "false", "no", "off"].includes(value))
        return false;
    throw new Error(`Invalid ${name}: "${input}". Use true/false.`);
}
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),
    DATABASE_URL: z.string().min(1),
    JWT_ACCESS_SECRET: z.string().min(1),
    JWT_REFRESH_SECRET: z.string().min(1),
    ACCESS_TOKEN_TTL: z.string().default("15m"),
    REFRESH_TOKEN_TTL: z.string().default("7d"),
    CORS_ORIGIN: z.string().default("http://localhost:3000"),
    API_BASE_URL: z.string().url().optional(),
    ENABLE_DOCS: z.string().optional(),
});
const parsed = envSchema.parse(process.env);
const corsOrigins = parsed.CORS_ORIGIN.split(",")
    .map((v) => v.trim())
    .filter(Boolean);
if (corsOrigins.length === 0) {
    throw new Error('CORS_ORIGIN must include at least one origin (comma-separated allowed).');
}
const accessTokenTtlMs = parseDurationToMs(parsed.ACCESS_TOKEN_TTL, "ACCESS_TOKEN_TTL");
const refreshTokenTtlMs = parseDurationToMs(parsed.REFRESH_TOKEN_TTL, "REFRESH_TOKEN_TTL");
const enableDocs = parseOptionalBoolean(parsed.ENABLE_DOCS, "ENABLE_DOCS");
export const env = {
    NODE_ENV: parsed.NODE_ENV,
    PORT: parsed.PORT,
    DATABASE_URL: parsed.DATABASE_URL,
    JWT_ACCESS_SECRET: parsed.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET: parsed.JWT_REFRESH_SECRET,
    ACCESS_TOKEN_TTL: parsed.ACCESS_TOKEN_TTL,
    REFRESH_TOKEN_TTL: parsed.REFRESH_TOKEN_TTL,
    ACCESS_TOKEN_TTL_MS: accessTokenTtlMs,
    REFRESH_TOKEN_TTL_MS: refreshTokenTtlMs,
    CORS_ORIGINS: corsOrigins,
    API_BASE_URL: parsed.API_BASE_URL ?? `http://localhost:${parsed.PORT}`,
    ENABLE_DOCS: enableDocs ?? parsed.NODE_ENV !== "production",
};
