import type { Response } from "express";
import type { AuthRequest, ValidatedRequest } from "../../types/http.js";
import { registerUser, loginUser, rotateRefreshToken, logout } from "./auth.service.js";
import type { LoginInput, RefreshInput, RegisterInput } from "./auth.schema.js";

export async function register(req: ValidatedRequest<RegisterInput>, res: Response) {
  const { email, password, name } = req.validated.body;
  const user = await registerUser(email, password, name);
  res.status(201).json({ user });
}

export async function login(req: ValidatedRequest<LoginInput>, res: Response) {
  const { email, password } = req.validated.body;
  const tokens = await loginUser(email, password);
  res.json(tokens);
}

export async function refresh(req: ValidatedRequest<RefreshInput>, res: Response) {
  const { refreshToken } = req.validated.body;
  const tokens = await rotateRefreshToken(refreshToken);
  res.json(tokens);
}

export async function logoutCtrl(req: ValidatedRequest<RefreshInput>, res: Response) {
  const { refreshToken } = req.validated.body;
  const out = await logout(refreshToken);
  res.json(out);
}

export async function me(req: AuthRequest, res: Response) {
  res.json({ user: req.user });
}
