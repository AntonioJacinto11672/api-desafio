import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  nome: string;
  email: string;
  senha: string;
  role: "cliente" | "atendente" | "administrador";
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    nome: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    senha: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ["cliente", "atendente", "administrador"],
      default: "cliente",
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

export const User: Model<IUser> = mongoose.model<IUser>("User", UserSchema);
