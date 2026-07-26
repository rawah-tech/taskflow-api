import { prisma } from "../../config/prisma.js";
import { env } from "../../config/env.js";
import { ApiError } from "../../utils/apiError.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";
import { sha256, signAccessToken, signRefreshToken, verifyRefresh } from "../../utils/tokens.js";
function refreshExpiryDateFromNow() {
    return new Date(Date.now() + env.REFRESH_TOKEN_TTL_MS);
}
function hasPrismaErrorCode(err, code) {
    return typeof err === "object" && err !== null && "code" in err && err.code === code;
}
export async function registerUser(email, password, name) {
    const passwordHash = await hashPassword(password);
    try {
        const user = await prisma.user.create({ data: { email, name, passwordHash } });
        return { id: user.id, email: user.email, name: user.name, role: user.role };
    }
    catch (err) {
        if (hasPrismaErrorCode(err, "P2002")) {
            throw new ApiError(409, "Email already in use");
        }
        throw err;
    }
}
export async function loginUser(email, password) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
        throw new ApiError(401, "Invalid credentials");
    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok)
        throw new ApiError(401, "Invalid credentials");
    const payload = { sub: user.id, role: user.role };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);
    await prisma.refreshToken.create({
        data: {
            tokenHash: sha256(refreshToken),
            userId: user.id,
            expiresAt: refreshExpiryDateFromNow(),
        },
    });
    return { accessToken, refreshToken };
}
export async function rotateRefreshToken(oldRefreshToken) {
    let payload;
    try {
        payload = verifyRefresh(oldRefreshToken);
    }
    catch {
        throw new ApiError(401, "Invalid/expired refresh token");
    }
    const oldHash = sha256(oldRefreshToken);
    const now = new Date();
    const stored = await prisma.refreshToken.findUnique({ where: { tokenHash: oldHash } });
    if (!stored || stored.revokedAt) {
        await prisma.refreshToken.updateMany({
            where: { userId: payload.sub, revokedAt: null, expiresAt: { gt: now } },
            data: { revokedAt: now },
        });
        throw new ApiError(401, "Refresh token reuse detected. Please login again.");
    }
    if (stored.expiresAt <= now)
        throw new ApiError(401, "Invalid/expired refresh token");
    const newAccessToken = signAccessToken({ sub: payload.sub, role: payload.role });
    const newRefreshToken = signRefreshToken({ sub: payload.sub, role: payload.role });
    await prisma.$transaction(async (tx) => {
        const revoked = await tx.refreshToken.updateMany({
            where: { tokenHash: oldHash, revokedAt: null, expiresAt: { gt: now } },
            data: { revokedAt: now },
        });
        if (revoked.count !== 1) {
            await tx.refreshToken.updateMany({
                where: { userId: payload.sub, revokedAt: null, expiresAt: { gt: now } },
                data: { revokedAt: now },
            });
            throw new ApiError(401, "Refresh token reuse detected. Please login again.");
        }
        await tx.refreshToken.create({
            data: {
                tokenHash: sha256(newRefreshToken),
                userId: payload.sub,
                expiresAt: refreshExpiryDateFromNow(),
            },
        });
    });
    return { accessToken: newAccessToken, refreshToken: newRefreshToken };
}
export async function logout(refreshToken) {
    const hash = sha256(refreshToken);
    await prisma.refreshToken.updateMany({
        where: { tokenHash: hash, revokedAt: null, expiresAt: { gt: new Date() } },
        data: { revokedAt: new Date() },
    });
    return { ok: true };
}
