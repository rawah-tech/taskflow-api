import { prisma } from "../../config/prisma.js";
import { ApiError } from "../../utils/apiError.js";
import type { Request, Response } from "express";
import type { ValidatedRequest } from "../../types/http.js";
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

export async function remove(req: ValidatedRequest<UserIdParamInput>, res: Response) {
  await prisma.user.delete({ where: { id: req.validated.params.id } });
  res.json({ ok: true });
}
