import "dotenv/config";
import { app } from "./src/app";
import { connectDatabase } from "./src/config/database";
import { env } from "./src/config/env";

const porta = env.PORT;

connectDatabase()
  .then(async () => {
    app.listen(porta, () => {
      console.log(`Servidor rodando em http://localhost:${porta}`);
      console.log(`Documentação: http://localhost:${porta}/api-docs`);
      
    });
  })
  .catch((erro) => {
    console.error("Falha ao iniciar:", erro);
    process.exit(1);
  });
