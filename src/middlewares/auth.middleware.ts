import { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userEmail?: string;
    }
  }
}

export function authMiddleware(request: Request, response: Response, next: NextFunction): void {
  const headerAutorizacao = request.headers.authorization;
  if (!headerAutorizacao?.startsWith("Bearer ")) {
    response.status(401).json({ mensagem: "Token não informado" });
    return;
  }

  const token = headerAutorizacao.slice(7);
  const payload = authService.verificarToken(token);
  if (!payload) {
    response.status(401).json({ mensagem: "Token inválido ou expirado" });
    return;
  }

  request.userId = payload.userId;
  request.userEmail = payload.email;
  next();
}
