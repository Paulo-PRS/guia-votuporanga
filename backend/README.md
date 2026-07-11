# API — Guia do Cidadão de Votuporanga

Back-end do Projeto Integrador (Fase 3), feito com **Node.js + Express + PostgreSQL**.

## Rotas disponíveis

| Método | Rota                  | Autenticação | Descrição                       |
|--------|------------------------|--------------|----------------------------------|
| GET    | `/api/locais`           | não          | Lista todos os locais (aceita `?categoria=`) |
| GET    | `/api/locais/:id`       | não          | Detalhe de um local              |
| POST   | `/api/locais`           | sim          | Cria um novo local               |
| GET    | `/api/eventos`          | não          | Lista todos os eventos           |
| POST   | `/api/eventos`          | sim          | Cria um novo evento              |
| DELETE | `/api/eventos/:id`      | sim          | Remove um evento                 |
| POST   | `/api/auth/register`    | não          | Cria uma conta de usuário        |
| POST   | `/api/auth/login`       | não          | Faz login e retorna um token JWT |

Rotas que exigem autenticação precisam do header:
`Authorization: Bearer <token>`

## Rodando localmente

### 1. Pré-requisitos
- Node.js instalado (v18+)
- PostgreSQL instalado localmente, **ou** uma conta gratuita no [Render](https://render.com) / [Railway](https://railway.app) para um banco na nuvem

### 2. Instalar dependências
```bash
cd backend
npm install
```

### 3. Configurar variáveis de ambiente
```bash
cp .env.example .env
```
Edite o `.env` e preencha `DATABASE_URL` com a string de conexão do seu banco.

### 4. Criar as tabelas e popular com os dados iniciais
```bash
npm run seed
```
Isso roda `config/schema.sql` (cria as tabelas) e depois `config/seed.sql` (insere os 49 locais e os 2 eventos que já estavam no front-end).

### 5. Rodar o servidor
```bash
npm run dev
```
A API sobe em `http://localhost:3001`. Teste em `http://localhost:3001/api/locais`.

## Deploy (gratuito)

**Passo 1 — Banco de dados no Render:**
1. Crie uma conta em [render.com](https://render.com)
2. "New" → "PostgreSQL" → escolha o plano gratuito
3. Copie a "Internal Database URL" (ou "External", se for conectar de fora)

**Passo 2 — API no Render:**
1. "New" → "Web Service" → conecte seu repositório do GitHub (pasta `backend`)
2. Build Command: `npm install`
3. Start Command: `npm start`
4. Em "Environment", adicione as variáveis: `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`
5. Depois do primeiro deploy, rode o seed uma vez (Render tem um "Shell" no painel do serviço): `npm run seed`

Alternativa: **Railway** funciona de forma parecida (banco + API no mesmo projeto).

## Estrutura de pastas
```
backend/
├── config/
│   ├── db.js              # conexão com o PostgreSQL
│   ├── schema.sql          # criação das tabelas
│   ├── seed.sql             # dados iniciais (locais + eventos)
│   ├── seed.js              # roda schema.sql + seed.sql
│   └── authMiddleware.js   # valida o token JWT
├── routes/
│   ├── locais.js
│   ├── eventos.js
│   └── auth.js
├── server.js                # ponto de entrada
├── package.json
└── .env.example
```
