# Controle de Alunos — Frontend

Aplicação frontend do **EduGestão — Sistema de Gerenciamento Acadêmico**, desenvolvida para oferecer uma interface web de gerenciamento de cursos, estudantes e notas, além de permitir o acompanhamento de informações acadêmicas.

A aplicação permite o acesso de usuários com diferentes perfis, oferecendo funcionalidades específicas para professores e alunos.

## Tecnologias utilizadas

- **Next.js 16** — framework React para desenvolvimento da aplicação web.
- **React 19** — biblioteca para construção de interfaces.
- **TypeScript** — tipagem estática.
- **Tailwind CSS 4** — estilização da interface.
- **shadcn/ui** — componentes de interface.
- **Better Auth** — autenticação e gerenciamento de sessões.
- **Zod** — validação de dados.
- **Lucide React** — biblioteca de ícones.
- **Sonner** — notificações na interface.
- **PostgreSQL (pg)** — conexão com o banco utilizado pelo Better Auth.

## Funcionalidades

- Cadastro e login de usuários.
- Autenticação e gerenciamento de sessões.
- Controle de acesso por perfil: professor e aluno.
- Dashboard dinâmico com indicadores por perfil.
- Filtro global por curso nas rotas do sistema.
- Gerenciamento de cursos.
- Gerenciamento de estudantes.
- Gerenciamento de notas com busca de estudantes por e-mail ou nome.
- Consulta de relatórios acadêmicos.
- Exibição de notificações e mensagens de retorno das operações.

## Estrutura do projeto

```text
controle-alunos-web/
│
├── src/
│   ├── app/
│   │   ├── (dashboard)/
│   │   │   ├── cursos/
│   │   │   ├── dashboard/
│   │   │   ├── estudantes/
│   │   │   ├── notas/
│   │   │   ├── relatorios/
│   │   │   └── layout.tsx
│   │   │
│   │   ├── api/
│   │   │   └── auth/
│   │   ├── cadastro/
│   │   ├── login/
│   │   ├── globals.css
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── curso-filter.tsx
│   │   └── logout-button.tsx
│   │
│   └── lib/
│       ├── api.ts
│       ├── auth.ts
│       ├── auth-client.ts
│       ├── auth-guard.ts
│       └── utils.ts
│
├── public/
├── .env.example
├── package.json
└── README.md
```

## Requisitos

Antes de executar a aplicação, é necessário ter instalado:

- Node.js (versão compatível com Next.js 16).
- npm.
- PostgreSQL.
- Backend do EduGestão configurado e em execução.

## Instalação

Clone o repositório, caso ainda não tenha feito isso, e entre na pasta do frontend:

```bash
cd controle-alunos-web
```

Instale as dependências:

```bash
npm install
```

## Configuração das variáveis de ambiente

Crie um arquivo `.env` na raiz da aplicação, utilizando `.env.example` como referência.

```env
# Banco de Dados (Better Auth)
DATABASE_URL="postgresql://usuario:senha@127.0.0.1:5433/controle_alunos"

# Autenticação (Better Auth)
BETTER_AUTH_SECRET="sua-chave-secreta"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Integração com a API AdonisJS
API_BASE_URL="http://localhost:3333"
API_SERVICE_EMAIL="email-de-integracao"
API_SERVICE_PASSWORD="senha-de-integracao"

# Cadastro de professores
PROFESSOR_SECRET_CODE="codigo-secreto"
```

**Descrição das variáveis:**

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | URL de conexão com o PostgreSQL utilizado pelo Better Auth. |
| `BETTER_AUTH_SECRET` | Chave secreta utilizada pelo Better Auth. |
| `BETTER_AUTH_URL` | Endereço base da aplicação. |
| `NEXT_PUBLIC_APP_URL` | URL pública da aplicação. |
| `API_BASE_URL` | Endereço da API AdonisJS. |
| `API_SERVICE_EMAIL` | E-mail da conta utilizada na integração com a API. |
| `API_SERVICE_PASSWORD` | Senha da conta utilizada na integração com a API. |
| `PROFESSOR_SECRET_CODE` | Código necessário para realizar cadastro com perfil de professor. |

**Importante:** não compartilhe o arquivo `.env` nem publique suas credenciais no GitHub.

## Executando a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção. |
| `npm run start` | Inicia a aplicação em modo de produção. |
| `npm run lint` | Executa a análise estática do código com ESLint. |

## Integração com o Backend

O frontend utiliza a API desenvolvida com AdonisJS para realizar operações relacionadas ao gerenciamento acadêmico.

A comunicação é realizada por meio de requisições HTTP, utilizando um mecanismo de autenticação de serviço para acessar os recursos disponibilizados pela API.

O endereço da API é configurado pela variável `API_BASE_URL`.

A autenticação dos usuários da aplicação é gerenciada pelo Better Auth.

## Documentação relacionada

- [README geral do EduGestão](../README.md)
- [Documentação do Backend](../controle-alunos-api/README.md)

## Integrantes

- **Ester Martins**
- **Bruno Vital**

---

Desenvolvido como projeto acadêmico.