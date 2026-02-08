import { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service";
import { createUserSchema, loginSchema } from "../dtos/user.dto";
import { ZodError } from "zod";

export class AuthController {
  async registrar(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const dadosValidados = createUserSchema.parse(request.body);
      const usuario = await authService.registrar(dadosValidados);
      response.status(201).json(usuario);
    } catch (erro) {
      if (erro instanceof ZodError) {
        response.status(400).json({
          mensagem: "Dados inválidos",
          erros: erro.flatten().fieldErrors,
        });
        return;
      }
      next(erro);
    }
  }

  async login(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const credenciais = loginSchema.parse(request.body);
      const resultado = await authService.login(credenciais);
      if (!resultado) {
        response.status(401).json({ mensagem: "E-mail ou senha inválidos" });
        return;
      }
      response.status(200).json(resultado);
    } catch (erro) {
      if (erro instanceof ZodError) {
        response.status(400).json({
          mensagem: "Dados inválidos",
          erros: erro.flatten().fieldErrors,
        });
        return;
      }
      next(erro);
    }
  }
}

export const authController = new AuthController();
