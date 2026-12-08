# Controle de Alunos — Backend

API responsável pelo backend do **EduGestão — Sistema de Gerenciamento Acadêmico**, desenvolvida para gerenciar as operações relacionadas a cursos, estudantes e notas.

A aplicação centraliza as regras de negócio, realiza a comunicação com o banco de dados PostgreSQL e disponibiliza endpoints HTTP para integração com o frontend.

## Tecnologias utilizadas

- **AdonisJS 7** — framework Node.js para desenvolvimento da API.
- **TypeScript** — tipagem estática.
- **PostgreSQL** — sistema de gerenciamento de banco de dados relacional.
- **Lucid ORM** — mapeamento objeto-relacional e gerenciamento de migrations.
- **VineJS** — validação de dados.
- **Luxon** — manipulação de datas e horários.
- **Swagger (adonis-autoswagger)** — documentação dos endpoints da API.

## Funcionalidades

- Autenticação de usuários e geração de tokens de acesso.
- Gerenciamento de cursos.
- Gerenciamento de estudantes.
- Gerenciamento de notas.
- Cálculo de médias dos estudantes.
- Classificação de estudantes aprovados e reprovados.
- Validação de dados recebidos pela API.
- Documentação dos endpoints por meio do Swagger.

## Estrutura do projeto

```text
controle-alunos-api/
│
├── app/
│   ├── controllers/
│   │   ├── auth_controller.ts
│   │   ├── cursos_controller.ts
│   │   ├── estudantes_controller.ts
│   │   └── notas_controller.ts
│   │
│   ├── middleware/
│   ├── models/
│   │   ├── curso.ts
│   │   ├── estudante.ts
│   │   ├── nota.ts
│   │   └── user.ts
│   │
│   └── validators/
│
├── config/
│   ├── database.ts
│   └── cors.ts
│
├── database/
│   └── migrations/
│
├── start/
│   ├── env.ts
│   └── routes.ts
│
├── tests/
├── docker-compose.yml
├── dockerfile
├── package.json
└── README.md
```

## Requisitos

Antes de executar a API, é necessário ter instalado:

- Node.js.
- npm.
- PostgreSQL ou Docker com Docker Compose.

## Instalação

Clone o repositório, caso ainda não tenha feito isso, e entre na pasta do backend:

```bash
cd controle-alunos-api
```

Instale as dependências:

```bash
npm install
```

## Configuração das variáveis de ambiente

Crie um arquivo `.env` na raiz do backend.

Configure as seguintes variáveis:

```env
NODE_ENV=development
PORT=3333
HOST=0.0.0.0
LOG_LEVEL=info

APP_KEY=sua-chave-secreta
APP_URL=http://localhost:3333

SESSION_DRIVER=cookie

DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=controle_alunos
```

**Descrição das variáveis:**

| Variável | Descrição |
|---|---|
| `NODE_ENV` | Ambiente de execução da aplicação. |
| `PORT` | Porta utilizada pelo servidor. |
| `HOST` | Endereço de rede no qual o servidor será executado. |
| `LOG_LEVEL` | Nível de registro dos logs. |
| `APP_KEY` | Chave secreta da aplicação AdonisJS. |
| `APP_URL` | Endereço base da API. |
| `SESSION_DRIVER` | Driver utilizado para gerenciamento de sessões. |
| `DB_HOST` | Endereço do servidor PostgreSQL. |
| `DB_PORT` | Porta do PostgreSQL. |
| `DB_USER` | Usuário do banco de dados. |
| `DB_PASSWORD` | Senha do banco de dados. |
| `DB_DATABASE` | Nome do banco de dados. |

**Importante:** não compartilhe o arquivo `.env` nem publique credenciais no GitHub.

## Banco de dados e migrations

A aplicação utiliza PostgreSQL e Lucid ORM para realizar a comunicação com o banco de dados.

As migrations são responsáveis pela criação e alteração das tabelas utilizadas pelo sistema.

Para executar as migrations:

```bash
node ace migration:run
```

Para consultar o estado das migrations:

```bash
node ace migration:status
```

## Endpoints da API

A API disponibiliza endpoints para autenticação, gerenciamento acadêmico e documentação.

### Autenticação

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/register` | Cadastro de usuário. |
| POST | `/login` | Autenticação de usuário. |

### Cursos

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/cursos` | Lista os cursos. |
| POST | `/cursos` | Cadastra um curso. |
| GET | `/cursos/:id` | Consulta um curso específico. |
| PUT | `/cursos/:id` | Atualiza um curso. |
| DELETE | `/cursos/:id` | Remove um curso. |

### Estudantes

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/estudantes` | Lista os estudantes. |
| POST | `/estudantes` | Cadastra um estudante. |
| GET | `/estudantes/:id` | Consulta um estudante específico. |
| PUT | `/estudantes/:id` | Atualiza os dados de um estudante. |
| DELETE | `/estudantes/:id` | Remove um estudante. |
| GET | `/estudantes/:id/media` | Consulta a média de um estudante. |
| GET | `/estudantes/aprovados` | Lista os estudantes aprovados. |
| GET | `/estudantes/reprovados` | Lista os estudantes reprovados. |

### Notas

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/notas` | Lista as notas. |
| POST | `/notas` | Cadastra uma nota. |
| GET | `/notas/:id` | Consulta uma nota específica. |
| PUT | `/notas/:id` | Atualiza uma nota. |
| DELETE | `/notas/:id` | Remove uma nota. |

### Documentação

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/swagger` | Disponibiliza a especificação da API. |
| GET | `/docs` | Disponibiliza a interface visual do Swagger. |

**Observação:** as rotas de gerenciamento acadêmico estão protegidas pelo middleware de autenticação. As rotas de cadastro e login são públicas.

## Executando a aplicação

Para iniciar o servidor em ambiente de desenvolvimento:

```bash
npm run dev
```

A API estará disponível em:

```text
http://localhost:3333
```

A documentação Swagger poderá ser acessada em:

```text
http://localhost:3333/docs
```

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor em desenvolvimento com HMR. |
| `npm run start` | Inicia o servidor de produção. |
| `npm run build` | Gera a versão de produção. |
| `npm run test` | Executa os testes automatizados. |
| `npm run lint` | Executa a análise estática do código. |
| `npm run format` | Formata os arquivos com Prettier. |
| `npm run typecheck` | Verifica os tipos TypeScript. |

## Integração com o Frontend

O backend disponibiliza os endpoints consumidos pela aplicação frontend desenvolvida com Next.js.

A comunicação acontece por meio de requisições HTTP, com autenticação por token para acesso às rotas protegidas.

O endereço da API é configurado no frontend por meio da variável `API_BASE_URL`.

## Documentação relacionada

- [README geral do EduGestão](../README.md)
- [Documentação do Frontend](../controle-alunos-web/README.md)

## Integrantes

- **Ester Martins**
- **Bruno Vital**

---

Desenvolvido como projeto acadêmico.