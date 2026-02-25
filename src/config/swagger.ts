export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API Desafio - Sistema de Gestão de Filas",
    version: "1.0.0",
    description: "API REST com fila de atendimento: clientes públicos criam bilhetes, atendentes e administradores gerenciam a fila através de autenticação JWT",
  },
  servers: [{ url: "/", description: "Servidor local" }],
  tags: [
    { name: "Auth", description: "Registro e login (público)" },
    { name: "Usuários", description: "CRUD de usuários (requer autenticação)" },
    { name: "Fila", description: "Gestão de bilhetes e filas (público para clientes, protegido para atendentes)" },
    { name: "Admin", description: "Administração de serviços e atendentes (requer papel administrador)" },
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
          role: { type: "string", enum: ["atendente", "administrador"], example: "atendente" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      CriarUsuario: {
        type: "object",
        required: ["nome", "email", "senha"],
        properties: {
          nome: { type: "string", minLength: 2, example: "João Silva" },
          email: { type: "string", format: "email", example: "joao@email.com" },
          senha: { type: "string", minLength: 6, example: "123456" },
          role: { type: "string", enum: ["atendente", "administrador"], example: "atendente", description: "Padrão: atendente" },
        },
      },
      AtualizarUsuario: {
        type: "object",
        properties: {
          nome: { type: "string", minLength: 2 },
          email: { type: "string", format: "email" },
          senha: { type: "string", minLength: 6 },
          role: { type: "string", enum: ["atendente", "administrador"] },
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
        summary: "Registrar novo atendente",
        description: "Registra um novo usuário com papel padrão 'atendente'. Para criar administrador, use POST /usuarios com papel 'administrador' (requer autenticação).",
        requestBody: {
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CriarUsuario" },
            },
          },
        },
        responses: {
          "201": { description: "Atendente criado com papel padrão 'atendente'", content: { "application/json": { schema: { $ref: "#/components/schemas/Usuario" } } } },
          "400": { description: "Dados inválidos" },
          "409": { description: "E-mail já cadastrado" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login para atendente ou administrador",
        description: "Faça login para obter um token JWT. O token contém o papel (atendente/administrador) e deve ser enviado em requisições protegidas.",
        requestBody: {
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/Login" } },
          },
        },
        responses: {
          "200": { description: "Login OK, token retornado com papel do usuário", content: { "application/json": { schema: { $ref: "#/components/schemas/LoginResposta" } } } },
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
