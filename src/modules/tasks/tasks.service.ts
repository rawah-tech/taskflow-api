import { TaskStatus, type Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma.js";
import { ApiError } from "../../utils/apiError.js";
import type { JwtUser } from "../../utils/tokens.js";
import type { CreateTaskInput, ListTasksInput, UpdateTaskInput } from "./tasks.schema.js";

/**
 * Ownership model:
 * - USER can manage tasks only within their own projects.
 * - ADMIN can manage any task/project.
 */
async function ensureProjectAccess(user: JwtUser, projectId: string) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) throw new ApiError(404, "Project not found");
  if (user.role === "ADMIN") return project;
  if (project.ownerId !== user.sub) throw new ApiError(403, "Forbidden (project not owned)");
  return project;
}

export async function createTask(user: JwtUser, data: CreateTaskInput["body"]) {
  await ensureProjectAccess(user, data.projectId);

  if (data.assigneeId) {
    const assignee = await prisma.user.findUnique({ where: { id: data.assigneeId } });
    if (!assignee) throw new ApiError(400, "Invalid assigneeId");
  }

  return prisma.task.create({
    data: {
      projectId: data.projectId,
      title: data.title,
      description: data.description,
      status: data.status ?? TaskStatus.TODO,
      assigneeId: data.assigneeId ?? null,
    },
  });
}

export async function listTasks(user: JwtUser, q: ListTasksInput["query"]) {
  const { page, limit, projectId, status, assigneeId } = q;

  const where: Prisma.TaskWhereInput = {};
  if (projectId) {
    await ensureProjectAccess(user, projectId);
    where.projectId = projectId;
  } else if (user.role !== "ADMIN") {
    // user can only see tasks in their own projects
    where.project = { ownerId: user.sub };
  }

  if (status) where.status = status;
  if (assigneeId) where.assigneeId = assigneeId;

  const [items, total] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      include: { project: true, assignee: { select: { id: true, email: true, name: true } } },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.task.count({ where }),
  ]);

  return { items, total, page, limit, pages: Math.ceil(total / limit) };
}

export async function getTask(user: JwtUser, id: string) {
  const task = await prisma.task.findUnique({
    where: { id },
    include: { project: true, assignee: { select: { id: true, email: true, name: true } } },
  });
  if (!task) throw new ApiError(404, "Task not found");

  if (user.role !== "ADMIN" && task.project.ownerId !== user.sub) throw new ApiError(403, "Forbidden");
  return task;
}

export async function updateTask(user: JwtUser, id: string, data: UpdateTaskInput["body"]) {
  await getTask(user, id);

  if (data.assigneeId !== undefined) {
    if (data.assigneeId !== null) {
      const assignee = await prisma.user.findUnique({ where: { id: data.assigneeId } });
      if (!assignee) throw new ApiError(400, "Invalid assigneeId");
    }
  }

  return prisma.task.update({
    where: { id },
    data: {
      title: data.title ?? undefined,
      description: data.description ?? undefined,
      status: data.status ?? undefined,
      assigneeId: data.assigneeId === undefined ? undefined : data.assigneeId,
    },
    include: { project: true, assignee: { select: { id: true, email: true, name: true } } },
  });
}

export async function deleteTask(user: JwtUser, id: string) {
  await getTask(user, id);
  await prisma.task.delete({ where: { id } });
  return { ok: true };
}
