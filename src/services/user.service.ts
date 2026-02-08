import bcrypt from "bcryptjs";
import { User, IUser } from "../models/User.model";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

const SALT_ROUNDS = 10;

export class UserService {
  async listarTodos(): Promise<IUser[]> {
    return User.find().select("-senha").lean().exec();
  }

  async buscarPorId(id: string): Promise<IUser | null> {
    return User.findById(id).select("-senha").lean().exec();
  }

  async buscarPorEmailComSenha(email: string): Promise<IUser | null> {
    return User.findOne({ email }).select("+senha").lean().exec();
  }

  async criar(dados: CreateUserDto): Promise<IUser> {
    const senhaHash = await bcrypt.hash(dados.senha, SALT_ROUNDS);
    const usuario = new User({ ...dados, senha: senhaHash });
    await usuario.save();
    const { senha: _senha, ...usuarioSemSenha } = usuario.toObject();
    return usuarioSemSenha as unknown as IUser;
  }

  async atualizar(id: string, dados: UpdateUserDto): Promise<IUser | null> {
    const dadosAtualizados = { ...dados };
    if (dadosAtualizados.senha) {
      dadosAtualizados.senha = await bcrypt.hash(dadosAtualizados.senha, SALT_ROUNDS);
    }
    const usuario = await User.findByIdAndUpdate(
      id,
      { $set: dadosAtualizados },
      { new: true, runValidators: true }
    )
      .select("-senha")
      .lean()
      .exec();
    return usuario ?? null;
  }

  async remover(id: string): Promise<boolean> {
    const resultado = await User.findByIdAndDelete(id).exec();
    return resultado !== null;
  }
}

export const userService = new UserService();
