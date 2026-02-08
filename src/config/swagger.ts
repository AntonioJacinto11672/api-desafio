export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API Desafio - Usuários",
    version: "1.0.0",
    description: "API REST com Node.js, Express, MongoDB, autenticação JWT e validação com Zod",
  },
  servers: [{ url: "/", description: "Servidor local" }],
  tags: [
    { name: "Auth", description: "Registro e login" },
    { name: "Usuários", description: "CRUD de usuários (requer autenticação)" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      Usuario: {
        type: "object",
        properties: {
          _id: { type: "string", example: "507f1f77bcf86cd799439011" },
          nome: { type: "string", example: "João Silva" },
          email: { type: "string", example: "joao@email.com" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      CriarUsuario: {
        type: "object",
        required: ["nome", "email", "senha"],
        properties: {
          nome: { type: "string", minLength: 2 },
          email: { type: "string", format: "email" },
          senha: { type: "string", minLength: 6 },
        },
      },
      AtualizarUsuario: {
        type: "object",
        properties: {
          nome: { type: "string", minLength: 2 },
          email: { type: "string", format: "email" },
          senha: { type: "string", minLength: 6 },
        },
      },
      Login: {
        type: "object",
        required: ["email", "senha"],
        properties: {
          email: { type: "string", format: "email" },
          senha: { type: "string" },
        },
      },
      LoginResposta: {
        type: "object",
        properties: {
          usuario: { $ref: "#/components/schemas/Usuario" },
          token: { type: "string" },
        },
      },
    },
  },
  paths: {
    "/auth/registrar": {
      post: {
        tags: ["Auth"],
        summary: "Registrar novo usuário",
        requestBody: {
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CriarUsuario" },
            },
          },
        },
        responses: {
          "201": { description: "Usuário criado", content: { "application/json": { schema: { $ref: "#/components/schemas/Usuario" } } } },
          "400": { description: "Dados inválidos" },
          "409": { description: "E-mail já cadastrado" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login",
        requestBody: {
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/Login" } },
          },
        },
        responses: {
          "200": { description: "Login OK", content: { "application/json": { schema: { $ref: "#/components/schemas/LoginResposta" } } } },
          "400": { description: "Dados inválidos" },
          "401": { description: "E-mail ou senha inválidos" },
        },
      },
    },
    "/usuarios": {
      get: {
        tags: ["Usuários"],
        summary: "Listar usuários",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "Lista de usuários" }, "401": { description: "Não autorizado" } },
      },
      post: {
        tags: ["Usuários"],
        summary: "Criar usuário",
        security: [{ bearerAuth: [] }],
        requestBody: {
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/CriarUsuario" } },
          },
        },
        responses: {
          "201": { description: "Usuário criado", content: { "application/json": { schema: { $ref: "#/components/schemas/Usuario" } } } },
          "400": { description: "Dados inválidos" },
          "401": { description: "Não autorizado" },
          "409": { description: "E-mail já cadastrado" },
        },
      },
    },
    "/usuarios/{id}": {
      get: {
        tags: ["Usuários"],
        summary: "Buscar usuário por ID",
        security: [{ bearerAuth: [] }],
        parameters: [{ in: "path", name: "id", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Usuário encontrado" }, "401": { description: "Não autorizado" }, "404": { description: "Usuário não encontrado" } },
      },
      patch: {
        tags: ["Usuários"],
        summary: "Atualizar usuário",
        security: [{ bearerAuth: [] }],
        parameters: [{ in: "path", name: "id", required: true, schema: { type: "string" } }],
        requestBody: {
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/AtualizarUsuario" } },
          },
        },
        responses: {
          "200": { description: "Usuário atualizado", content: { "application/json": { schema: { $ref: "#/components/schemas/Usuario" } } } },
          "400": { description: "Dados inválidos" },
          "401": { description: "Não autorizado" },
          "404": { description: "Usuário não encontrado" },
        },
      },
      delete: {
        tags: ["Usuários"],
        summary: "Remover usuário",
        security: [{ bearerAuth: [] }],
        parameters: [{ in: "path", name: "id", required: true, schema: { type: "string" } }],
        responses: { "204": { description: "Removido" }, "401": { description: "Não autorizado" }, "404": { description: "Usuário não encontrado" } },
      },
    },
  },
};
