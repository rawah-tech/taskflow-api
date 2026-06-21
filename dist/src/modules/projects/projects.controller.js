import * as svc from "./projects.service.js";
export async function create(req, res) {
    const p = await svc.createProject(req.user.sub, req.validated.body);
    res.status(201).json(p);
}
export async function list(req, res) {
    const { page, limit, search } = req.validated.query;
    const out = await svc.listProjects(req.user.sub, page, limit, search);
    res.json(out);
}
export async function getOne(req, res) {
    const p = await svc.getProject(req.user.sub, req.validated.params.id);
    res.json(p);
}
export async function update(req, res) {
    const p = await svc.updateProject(req.user.sub, req.validated.params.id, req.validated.body);
    res.json(p);
}
export async function remove(req, res) {
    const out = await svc.deleteProject(req.user.sub, req.validated.params.id);
    res.json(out);
}
