import type { Response } from "express";
import type { AuthValidatedRequest } from "../../types/http.js";
import * as svc from "./projects.service.js";
import type {
  CreateProjectInput,
  ListProjectsInput,
  ProjectIdParamInput,
  UpdateProjectInput,
} from "./projects.schema.js";

export async function create(req: AuthValidatedRequest<CreateProjectInput>, res: Response) {
  const p = await svc.createProject(req.user.sub, req.validated.body);
  res.status(201).json(p);
}

export async function list(req: AuthValidatedRequest<ListProjectsInput>, res: Response) {
  const { page, limit, search } = req.validated.query;
  const out = await svc.listProjects(req.user.sub, page, limit, search);
  res.json(out);
}

export async function getOne(req: AuthValidatedRequest<ProjectIdParamInput>, res: Response) {
  const p = await svc.getProject(req.user.sub, req.validated.params.id);
  res.json(p);
}

export async function update(req: AuthValidatedRequest<UpdateProjectInput>, res: Response) {
  const p = await svc.updateProject(req.user.sub, req.validated.params.id, req.validated.body);
  res.json(p);
}

export async function remove(req: AuthValidatedRequest<ProjectIdParamInput>, res: Response) {
  const out = await svc.deleteProject(req.user.sub, req.validated.params.id);
  res.json(out);
}
