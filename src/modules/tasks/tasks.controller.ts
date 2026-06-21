import type { Response } from "express";
import type { AuthValidatedRequest } from "../../types/http.js";
import * as svc from "./tasks.service.js";
import type { CreateTaskInput, ListTasksInput, TaskIdParamInput, UpdateTaskInput } from "./tasks.schema.js";

export async function create(req: AuthValidatedRequest<CreateTaskInput>, res: Response) {
  const t = await svc.createTask(req.user, req.validated.body);
  res.status(201).json(t);
}

export async function list(req: AuthValidatedRequest<ListTasksInput>, res: Response) {
  const out = await svc.listTasks(req.user, req.validated.query);
  res.json(out);
}

export async function getOne(req: AuthValidatedRequest<TaskIdParamInput>, res: Response) {
  const t = await svc.getTask(req.user, req.validated.params.id);
  res.json(t);
}

export async function update(req: AuthValidatedRequest<UpdateTaskInput>, res: Response) {
  const t = await svc.updateTask(req.user, req.validated.params.id, req.validated.body);
  res.json(t);
}

export async function remove(req: AuthValidatedRequest<TaskIdParamInput>, res: Response) {
  const out = await svc.deleteTask(req.user, req.validated.params.id);
  res.json(out);
}
