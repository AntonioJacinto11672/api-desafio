import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import mongoose from "mongoose";

interface RespostaErro {
  mensagem: string;
  erros?: Record<string, unknown>;
}

export function errorHandlerMiddleware(
  erro: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
): void {
  console.error("Erro:", erro);

  if (erro instanceof ZodError) {
    const resposta: RespostaErro = {
      mensagem: "Dados inválidos",
      erros: erro.flatten().fieldErrors,
    };
    response.status(400).json(resposta);
    return;
  }

  if (erro instanceof mongoose.Error.CastError) {
    response.status(400).json({ mensagem: "ID inválido" });
    return;
  }

  if (erro instanceof mongoose.Error.DocumentNotFoundError) {
    response.status(404).json({ mensagem: "Recurso não encontrado" });
    return;
  }

  const mongoErro = erro as { code?: number };
  if (mongoErro?.code === 11000) {
    response.status(409).json({ mensagem: "E-mail já cadastrado" });
    return;
  }

  response.status(500).json({
    mensagem: "Erro interno do servidor",
  });
}
