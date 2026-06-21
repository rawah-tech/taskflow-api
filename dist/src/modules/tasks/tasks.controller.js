import * as svc from "./tasks.service.js";
export async function create(req, res) {
    const t = await svc.createTask(req.user, req.validated.body);
    res.status(201).json(t);
}
export async function list(req, res) {
    const out = await svc.listTasks(req.user, req.validated.query);
    res.json(out);
}
export async function getOne(req, res) {
    const t = await svc.getTask(req.user, req.validated.params.id);
    res.json(t);
}
export async function update(req, res) {
    const t = await svc.updateTask(req.user, req.validated.params.id, req.validated.body);
    res.json(t);
}
export async function remove(req, res) {
    const out = await svc.deleteTask(req.user, req.validated.params.id);
    res.json(out);
}
