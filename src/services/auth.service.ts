import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { userService } from "./user.service";
import { CreateUserDto, LoginDto } from "../dtos/user.dto";
import { IUser } from "../models/User.model";

export interface TokenPayload {
  userId: string;
  email: string;
  role?: string;
}

export class AuthService {
  async registrar(dados: CreateUserDto): Promise<IUser> {
    return userService.criar(dados);
  }

  async login(credenciais: LoginDto): Promise<{ usuario: IUser; token: string } | null> {
    const usuario = await userService.buscarPorEmailComSenha(credenciais.email);
    if (!usuario?.senha) return null;

    const senhaValida = await bcrypt.compare(credenciais.senha, usuario.senha);
    if (!senhaValida) return null;

    const { senha: _senha, ...usuarioSemSenha } = usuario as any;
    const payload: TokenPayload = {
      userId: usuario._id.toString(),
      email: usuario.email,
      role: (usuario as any).role,
    };
    const token = jwt.sign(payload, env.JWT_SECRET, { expiresIn: "7d" });
    return { usuario: usuarioSemSenha as IUser, token };
  }

  verificarToken(token: string): TokenPayload | null {
    try {
      const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
      return payload;
    } catch {
      return null;
    }
  }
}

export const authService = new AuthService();
