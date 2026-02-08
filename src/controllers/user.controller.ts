import { Request, Response, NextFunction } from "express";
import { userService } from "../services/user.service";
import { createUserSchema, updateUserSchema } from "../dtos/user.dto";
import { ZodError } from "zod";

export class UserController {
  async listar(_request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const usuarios = await userService.listarTodos();
      response.status(200).json(usuarios);
    } catch (erro) {
      next(erro);
    }
  }

  async buscarPorId(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(request.params.id ?? "");
      const usuario = await userService.buscarPorId(id);
      if (!usuario) {
        response.status(404).json({ mensagem: "Usuário não encontrado" });
        return;
      }
      response.status(200).json(usuario);
    } catch (erro) {
      next(erro);
    }
  }

  async criar(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const dadosValidados = createUserSchema.parse(request.body);
      const usuario = await userService.criar(dadosValidados);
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

  async atualizar(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(request.params.id ?? "");
      const dadosValidados = updateUserSchema.parse(request.body);
      const usuario = await userService.atualizar(id, dadosValidados);
      if (!usuario) {
        response.status(404).json({ mensagem: "Usuário não encontrado" });
        return;
      }
      response.status(200).json(usuario);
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

  async remover(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const id = String(request.params.id ?? "");
      const removido = await userService.remover(id);
      if (!removido) {
        response.status(404).json({ mensagem: "Usuário não encontrado" });
        return;
      }
      response.status(204).send();
    } catch (erro) {
      next(erro);
    }
  }
}

export const userController = new UserController();
