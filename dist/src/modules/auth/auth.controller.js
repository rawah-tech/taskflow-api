import { registerUser, loginUser, rotateRefreshToken, logout } from "./auth.service.js";
export async function register(req, res) {
    const { email, password, name } = req.validated.body;
    const user = await registerUser(email, password, name);
    res.status(201).json({ user });
}
export async function login(req, res) {
    const { email, password } = req.validated.body;
    const tokens = await loginUser(email, password);
    res.json(tokens);
}
export async function refresh(req, res) {
    const { refreshToken } = req.validated.body;
    const tokens = await rotateRefreshToken(refreshToken);
    res.json(tokens);
}
export async function logoutCtrl(req, res) {
    const { refreshToken } = req.validated.body;
    const out = await logout(refreshToken);
    res.json(out);
}
export async function me(req, res) {
    res.json({ user: req.user });
}
