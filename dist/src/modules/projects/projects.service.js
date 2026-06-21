import { prisma } from "../../config/prisma.js";
import { ApiError } from "../../utils/apiError.js";
export async function createProject(ownerId, data) {
    return prisma.project.create({ data: { ...data, ownerId } });
}
export async function listProjects(ownerId, page, limit, search) {
    const where = {
        ownerId,
        ...(search ? { name: { contains: search, mode: "insensitive" } } : {}),
    };
    const [items, total] = await Promise.all([
        prisma.project.findMany({
            where,
            orderBy: { updatedAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.project.count({ where }),
    ]);
    return { items, total, page, limit, pages: Math.ceil(total / limit) };
}
export async function getProject(ownerId, id) {
    const p = await prisma.project.findFirst({ where: { id, ownerId } });
    if (!p)
        throw new ApiError(404, "Project not found");
    return p;
}
export async function updateProject(ownerId, id, data) {
    await getProject(ownerId, id);
    return prisma.project.update({ where: { id }, data });
}
export async function deleteProject(ownerId, id) {
    await getProject(ownerId, id);
    await prisma.project.delete({ where: { id } });
    return { ok: true };
}
