import { z } from "zod";

const taskStatusSchema = z.enum(["TODO", "IN_PROGRESS", "DONE"]);

export const createTaskSchema = z.object({
  body: z.object({
    projectId: z.string().cuid(),
    title: z.string().min(2),
    description: z.string().max(1000).optional(),
    assigneeId: z.string().cuid().optional(),
    status: taskStatusSchema.optional(),
  }),
});

export const listTasksSchema = z.object({
  query: z.object({
    projectId: z.string().cuid().optional(),
    status: taskStatusSchema.optional(),
    assigneeId: z.string().cuid().optional(),
    page: z.coerce.number().min(1).default(1),
    limit: z.coerce.number().min(1).max(100).default(10),
  }),
});

export const updateTaskSchema = z.object({
  params: z.object({ id: z.string().cuid() }),
  body: z.object({
    title: z.string().min(2).optional(),
    description: z.string().max(1000).optional(),
    status: taskStatusSchema.optional(),
    assigneeId: z.string().cuid().nullable().optional(),
  }),
});

export const taskIdParamSchema = z.object({
  params: z.object({ id: z.string().cuid() }),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type ListTasksInput = z.infer<typeof listTasksSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type TaskIdParamInput = z.infer<typeof taskIdParamSchema>;
