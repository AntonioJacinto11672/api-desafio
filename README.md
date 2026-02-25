# API Desafio – Sistema de Gestão de Filas

API REST em Node.js com Express e MongoDB, com autenticação JWT, validação com Zod, documentação Swagger e gestão de filas com papéis de usuário (Atendente e Administrador).

## 📋 Visão Geral

Sistema de fila para atendimento de clientes em serviços específicos. **Clientes não possuem usuário** — acessam via página pública para solicitar bilhetes. Apenas **Atendentes** e **Administradores** são usuários do sistema.

### 🎯 Papéis de Utilizadores

- **Administrador** (`administrador`): Gerencia serviços, atribui atendentes e visualiza estatísticas. Criado automaticamente na inicialização (padrão: `admin@email.com` / `admin123`).
- **Atendente** (`atendente`): Atende clientes na fila de seus serviços atribuídos. Papel padrão para novos usuários.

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

### 🔓 Autenticação (público)

| Método | Rota               | Descrição                    |
|--------|---------------------|------------------------------|
| POST   | `/auth/registrar`   | Registrar novo atendente     |
| POST   | `/auth/login`       | Login (retorna token JWT)    |

### 👥 Usuários (requer token JWT)

Enviar o token no header: `Authorization: Bearer <token>`.

| Método | Rota            | Descrição                    |
|--------|------------------|------------------------------|
| GET    | `/usuarios`      | Listar todos usuários        |
| GET    | `/usuarios/:id`  | Buscar usuário por ID        |
| POST   | `/usuarios`      | Criar usuário (atendente)    |
| PATCH  | `/usuarios/:id`  | Atualizar usuário            |
| DELETE | `/usuarios/:id`  | Remover usuário              |

### 📞 Fila (público para clientes, protegido para atendentes)

| Método | Rota                        | Descrição                         | Acesso      |
|--------|------------------------------|-----------------------------------|-------------|
| GET    | `/queue/services`           | Listar serviços disponíveis       | Público     |
| POST   | `/queue/tickets`            | Criar bilhete (cliente público)   | Público     |
| GET    | `/queue/position?ticketId=` | Verificar posição na fila         | Público     |
| POST   | `/queue/next`               | Chamar próximo cliente            | Atendente   |
| POST   | `/queue/tickets/:id/marked` | Marcar bilhete como atendido      | Atendente   |

### ⚙️ Administração (requer papel administrador)

| Método | Rota                         | Descrição                              |
|--------|-------------------------------|----------------------------------------|
| GET    | `/admin/services`            | Listar serviços                        |
| POST   | `/admin/services`            | Criar serviço                          |
| PUT    | `/admin/services/:id`        | Atualizar serviço                      |
| DELETE | `/admin/services/:id`        | Remover serviço                        |
| POST   | `/admin/attendants/:id/services` | Atribuir serviços a atendente      |
| GET    | `/admin/statistics`          | Visualizar estatísticas de fila        |

## Exemplos de uso

### Registrar atendente

```bash
curl -X POST http://localhost:3000/auth/registrar \
  -H "Content-Type: application/json" \
  -d '{"nome":"João Silva","email":"joao@email.com","senha":"123456"}'
```

**Resposta**: Novo usuário criado com papel `atendente` por padrão.

### Login (atendente/administrador)

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao@email.com","senha":"123456"}'
```

Resposta: `{"usuario":{..., "role":"atendente"},"token":"eyJhbG..."}`.

### Cliente público — Criar bilhete (sem autenticação)

```bash
curl -X POST http://localhost:3000/queue/tickets \
  -H "Content-Type: application/json" \
  -d '{"serviceId":"<SERVICE_ID>"}'
```

**Resposta**:
```json
{
  "_id": "...",
  "numero": 1,
  "code": "P-001",
  "service": "<SERVICE_ID>",
  "status": "waiting",
  "createdAt": "2026-02-25T...",
  "updatedAt": "2026-02-25T..."
}
```

### Cliente público — Verificar posição na fila

```bash
curl -X GET "http://localhost:3000/queue/position?ticketId=<TICKET_ID>"
```

Retorna posição (número inteiro) na fila.

### Administrador — Criar serviço (requer token)

```bash
curl -X POST http://localhost:3000/admin/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ADMIN_TOKEN>" \
  -d '{"nome":"Pagamento","descricao":"Serviço de pagamento"}'
```

**Resposta**: Serviço criado com `slug` auto-gerado (ex: `pagamento`).

### Atendente — Chamar próximo cliente

```bash
curl -X POST http://localhost:3000/queue/next \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ATTENDANT_TOKEN>" \
  -d '{"serviceId":"<SERVICE_ID>"}'
```

Retorna o próximo bilhete em status `called` atribuído ao atendente.

### Listar usuários (com token)

```bash
curl -X GET http://localhost:3000/usuarios \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

## Estrutura do projeto

```
src/
├── config/          # Configurações (env, database, swagger)
├── controllers/     # Controllers (auth, user, queue, admin)
├── dtos/            # DTOs e validação com Zod
├── middlewares/     # Error handler, autenticação JWT, role-based access
├── models/          # Modelos Mongoose (User, Service, Ticket, Counter)
├── routes/          # Rotas (auth, user, queue, admin)
├── services/        # Regras de negócio (auth, user, queue, services, attendants)
├── types/           # Type definitions
└── app.ts           # Aplicação Express
server.ts            # Entrada do servidor
```

## 🔍 Fluxo de Funcionamento

### Fluxo do Cliente (Público)

1. Acessa `http://localhost:3000`
2. Visualiza página com lista de serviços
3. Seleciona serviço
4. Sistema gera bilhete com código `PREFIXO-NNN` (ex: `P-001`)
5. Cliente recebe código e pode verificar posição na fila

### Fluxo do Atendente (Autenticado)

1. Faz login em `/auth/login`
2. Recebe token JWT com papel `atendente`
3. Consulta `/queue/next` para chamar próximo cliente do serviço
4. Marca bilhete como atendido via `/queue/tickets/:id/marked`

### Fluxo do Administrador (Autenticado)

1. Faz login em `/auth/login` (papel `administrador`)
2. Cria serviços via `/admin/services`
3. Atribui serviços aos atendentes via `/admin/attendants/:id/services`
4. Visualiza estatísticas de fila em `/admin/statistics`

## Detalhes Técnicos

### Ticket Code (Bilhete)

- **Formato**: `PREFIX-NNN` (ex: `P-001`, `R-042`)
- **PREFIX**: Inicial maiúscula do slug do serviço (ou `G` para geral)
- **NNN**: Número zero-padded da sequência por serviço (001, 002, ..., 999)
- **Geração**: Usa contador atômico por serviço para evitar race conditions

### Service Slug

- Auto-gerado a partir do campo `nome` (ex: "Pagamento" → "pagamento")
- Normaliza acentos e caracteres especiais
- Único no banco de dados

### Autenticação JWT

Todas as rotas protegidas requerem token no header:
```
Authorization: Bearer <JWT_TOKEN>
```

O token inclui `userId`, `email` e `role`.

### Validação com Zod

Todos os DTOs são validados com Zod:
- `createUserSchema`: nome (≥2 caracteres), email válido, senha (≥6 caracteres), role (atendente/administrador)
- `loginSchema`: email válido, senha obrigatória
- Respostas 400 com detalhamento de erros de validação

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
