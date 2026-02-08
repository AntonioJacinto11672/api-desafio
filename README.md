# API Desafio – Back-end

API REST em Node.js com Express e MongoDB, com autenticação JWT, validação com Zod e documentação Swagger.

## Requisitos

- **Node.js** 18+
- **MongoDB** (local ou Atlas)
- **npm** ou **yarn**

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto (ou use o `.env.example` como base):

```env
# Porta do servidor (opcional, padrão: 3000)
PORT=3000

# URL de conexão do MongoDB
MONGO_URI=mongodb://127.0.0.1:27017/desafio

# Chave secreta para JWT (mínimo 8 caracteres)
JWT_SECRET=sua_chave_secreta_aqui
```

| Variável   | Obrigatório | Descrição                          |
|-----------|-------------|------------------------------------|
| `PORT`    | Não         | Porta do servidor (padrão: 3000)  |
| `MONGO_URI` | Sim       | URI de conexão do MongoDB          |
| `JWT_SECRET` | Sim      | Chave para assinatura do token JWT |

## Instalação

```bash
npm install
```

## Executar o projeto

```bash
npm run dev
```

O servidor sobe em `http://localhost:3000` (ou na porta definida em `PORT`).

- **Documentação da API (Swagger):** http://localhost:3000/api-docs  
- **Página inicial:** http://localhost:3000  

## Endpoints

### Autenticação (público)

| Método | Rota               | Descrição                    |
|--------|---------------------|------------------------------|
| POST   | `/auth/registrar`   | Registrar novo usuário       |
| POST   | `/auth/login`       | Login (retorna token JWT)    |

### Usuários (requer token JWT)

Enviar o token no header: `Authorization: Bearer <token>`.

| Método | Rota            | Descrição              |
|--------|------------------|------------------------|
| GET    | `/usuarios`      | Listar todos usuários  |
| GET    | `/usuarios/:id`  | Buscar usuário por ID  |
| POST   | `/usuarios`      | Criar usuário          |
| PATCH  | `/usuarios/:id`  | Atualizar usuário      |
| DELETE | `/usuarios/:id`  | Remover usuário        |

## Exemplos de uso

### Registrar usuário

```bash
curl -X POST http://localhost:3000/auth/registrar \
  -H "Content-Type: application/json" \
  -d '{"nome":"João Silva","email":"joao@email.com","senha":"123456"}'
```

### Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao@email.com","senha":"123456"}'
```

Resposta (exemplo): `{"usuario":{...},"token":"eyJhbG..."}`.

### Listar usuários (com token)

```bash
curl -X GET http://localhost:3000/usuarios \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

## Estrutura do projeto

```
src/
├── config/          # Configurações (env, database, swagger)
├── controllers/     # Controllers (auth, user)
├── dtos/            # DTOs e validação com Zod
├── middlewares/     # Error handler, autenticação JWT
├── models/          # Modelos Mongoose
├── routes/          # Rotas (auth, user, index)
├── services/        # Regras de negócio (auth, user)
└── app.ts           # Aplicação Express
server.ts            # Entrada do servidor
```

## Status HTTP utilizados

- **200** – OK (GET/PATCH com sucesso)
- **201** – Created (POST com sucesso)
- **204** – No Content (DELETE com sucesso)
- **400** – Bad Request (validação ou dados inválidos)
- **401** – Unauthorized (token ausente/inválido ou login incorreto)
- **404** – Not Found (recurso não encontrado)
- **409** – Conflict (e-mail já cadastrado)
- **500** – Internal Server Error (erro inesperado)

## Tecnologias

- **Express** – servidor HTTP
- **MongoDB** + **Mongoose** – banco de dados
- **Zod** – validação de DTOs
- **JWT** – autenticação
- **bcryptjs** – hash de senha
- **Swagger UI** – documentação da API
- **TypeScript** – tipagem estática
