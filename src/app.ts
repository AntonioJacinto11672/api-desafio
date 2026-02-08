import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./config/swagger";
import { routes } from "./routes/index";
import { errorHandlerMiddleware } from "./middlewares/errorHandler.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (_request, response) => {
  response.send(`
    <h1>API Desafio</h1>
    <p>Endpoints:</p>
    <ul>
      <li><strong>POST /auth/registrar</strong> – Registrar usuário</li>
      <li><strong>POST /auth/login</strong> – Login (retorna token JWT)</li>
      <li><strong>GET /usuarios</strong> – Listar usuários (Bearer token)</li>
      <li><strong>GET /usuarios/:id</strong> – Buscar usuário (Bearer token)</li>
      <li><strong>POST /usuarios</strong> – Criar usuário (Bearer token)</li>
      <li><strong>PATCH /usuarios/:id</strong> – Atualizar usuário (Bearer token)</li>
      <li><strong>DELETE /usuarios/:id</strong> – Remover usuário (Bearer token)</li>
    </ul>
    <p><a href="/api-docs">Documentação Swagger</a></p>
  `);
});

app.use(routes);

app.use(errorHandlerMiddleware);

export { app };
