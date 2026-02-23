import { z } from "zod";

const senhaMinima = 6;

export const createUserSchema = z.object({
  nome: z.string().min(2, "Nome deve ter no mínimo 2 caracteres").trim(),
  email: z.string().email("E-mail inválido").toLowerCase().trim(),
  senha: z.string().min(senhaMinima, `Senha deve ter no mínimo ${senhaMinima} caracteres`),
  role: z
    .enum(["cliente", "atendente", "administrador"] as const)
    .optional()
    .default("cliente"),
});

export const updateUserSchema = z.object({
  nome: z.string().min(2, "Nome deve ter no mínimo 2 caracteres").trim().optional(),
  email: z.string().email("E-mail inválido").toLowerCase().trim().optional(),
  senha: z.string().min(senhaMinima, `Senha deve ter no mínimo ${senhaMinima} caracteres`).optional(),
  role: z.enum(["cliente", "atendente", "administrador"] as const).optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "Envie ao menos um campo para atualizar",
});

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido").toLowerCase().trim(),
  senha: z.string().min(1, "Senha é obrigatória"),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
export type UpdateUserDto = z.infer<typeof updateUserSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
