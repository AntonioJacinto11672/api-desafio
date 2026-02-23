import mongoose from "mongoose";
import { env } from "./env";
import { AuthController } from "../controllers/auth.controller";

export async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log("MongoDB conectado com sucesso");
    const users = new AuthController()
    const res = await users.userDafault();


  } catch (databaseError) {
    console.error("Erro ao conectar ao MongoDB:", databaseError);
    process.exit(1);
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
  console.log("MongoDB desconectado");
}
