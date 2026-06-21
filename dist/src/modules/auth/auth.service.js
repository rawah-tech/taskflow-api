import { prisma } from "../../config/prisma.js";
import { env } from "../../config/env.js";
import { ApiError } from "../../utils/apiError.js";
import { hashPassword, verifyPassword } from "../../utils/password.js";
import { sha256, signAccessToken, signRefreshToken, verifyRefresh } from "../../utils/tokens.js";
function refreshExpiryDateFromNow() {
    return new Date(Date.now() + env.REFRESH_TOKEN_TTL_MS);
}
export async function registerUser(email, password, name) {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists)
        throw new ApiError(409, "Email already in use");
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({ data: { email, name, passwordHash } });
    return { id: user.id, email: user.email, name: user.name, role: user.role };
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
    const stored = await prisma.refreshToken.findUnique({ where: { tokenHash: oldHash } });
    if (!stored || stored.revokedAt) {
        // Basic containment for suspected reuse: revoke all active tokens for user
        await prisma.refreshToken.updateMany({
            where: { userId: payload.sub, revokedAt: null, expiresAt: { gt: new Date() } },
            data: { revokedAt: new Date() },
        });
        throw new ApiError(401, "Refresh token reuse detected. Please login again.");
    }
    if (stored.expiresAt <= new Date())
        throw new ApiError(401, "Invalid/expired refresh token");
    await prisma.refreshToken.update({
        where: { tokenHash: oldHash },
        data: { revokedAt: new Date() },
    });
    const newAccessToken = signAccessToken({ sub: payload.sub, role: payload.role });
    const newRefreshToken = signRefreshToken({ sub: payload.sub, role: payload.role });
    await prisma.refreshToken.create({
        data: {
            tokenHash: sha256(newRefreshToken),
            userId: payload.sub,
            expiresAt: refreshExpiryDateFromNow(),
        },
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
