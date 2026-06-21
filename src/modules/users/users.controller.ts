import { Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma.js";
import { ApiError } from "../../utils/apiError.js";
import type { Request, Response } from "express";
import type { AuthValidatedRequest, ValidatedRequest } from "../../types/http.js";
import type { UserIdParamInput } from "./users.schema.js";

export async function list(_req: Request, res: Response) {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, name: true, role: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(users);
}

export async function getOne(req: ValidatedRequest<UserIdParamInput>, res: Response) {
  const u = await prisma.user.findUnique({
    where: { id: req.validated.params.id },
    select: { id: true, email: true, name: true, role: true, createdAt: true },
  });
  if (!u) throw new ApiError(404, "User not found");
  res.json(u);
}

export async function remove(req: AuthValidatedRequest<UserIdParamInput>, res: Response) {
  const targetId = req.validated.params.id;

  if (targetId === req.user.sub) {
    throw new ApiError(400, "Admins cannot delete their own account");
  }

  await prisma.$transaction(
    async (tx) => {
      const target = await tx.user.findUnique({
        where: { id: targetId },
        select: { id: true, role: true },
      });

      if (!target) throw new ApiError(404, "User not found");

      if (target.role === "ADMIN") {
        const adminCount = await tx.user.count({ where: { role: "ADMIN" } });
        if (adminCount <= 1) throw new ApiError(409, "Cannot delete the last admin account");
      }

      await tx.user.delete({ where: { id: targetId } });
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
  );

  res.json({ ok: true });
}
