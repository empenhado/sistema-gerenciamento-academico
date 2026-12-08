# EduGestão — Sistema de Gerenciamento Acadêmico

O **EduGestão** é um sistema web desenvolvido para facilitar o gerenciamento de informações acadêmicas, permitindo a organização de cursos, estudantes e notas em um único ambiente.

A plataforma busca reduzir a dependência de registros físicos e planilhas manuais, oferecendo uma maneira mais prática e centralizada de administrar informações acadêmicas.

## Objetivo

Desenvolver uma aplicação web que auxilie professores e alunos no gerenciamento e acompanhamento de informações acadêmicas, proporcionando uma interface organizada e funcionalidades que facilitem as atividades do ambiente educacional.

## Funcionalidades

- **Autenticação de usuários:** cadastro e login na plataforma.
- **Controle de acesso:** diferenciação entre os perfis de professor e aluno.
- **Gerenciamento de cursos:** cadastro, visualização, edição e exclusão de cursos.
- **Gerenciamento de estudantes:** cadastro, consulta, edição e exclusão de estudantes.
- **Gerenciamento de notas:** registro e administração das notas dos estudantes.
- **Relatórios acadêmicos:** consulta de estudantes aprovados e reprovados, com suas respectivas médias.

## Tecnologias utilizadas

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Better Auth

### Backend
- AdonisJS
- TypeScript
- PostgreSQL
- Lucid ORM

## Arquitetura do projeto

O sistema está dividido em duas aplicações independentes que trabalham em conjunto:

| Aplicação | Responsabilidade |
|---|---|
| `controle-alunos-web` | Interface do usuário e interação com a plataforma. |
| `controle-alunos-api` | Processamento das requisições, regras de negócio e acesso aos dados. |

O frontend realiza requisições à API para consultar e manipular as informações armazenadas no banco de dados PostgreSQL.

## Estrutura do repositório

```text
sistema-gerenciamento-academico/
│
├── controle-alunos-web/    # Aplicação frontend
│   └── README.md
│
├── controle-alunos-api/    # Aplicação backend
│   └── README.md
│
└── README.md               # Documentação geral do projeto
```

## Como executar o projeto

Para executar o EduGestão localmente, é necessário configurar e iniciar o backend e o frontend separadamente.

1. Configure o banco de dados PostgreSQL.
2. Configure as variáveis de ambiente do backend e execute a API.
3. Configure as variáveis de ambiente do frontend e execute a aplicação web.
4. Acesse a aplicação pelo endereço local disponibilizado pelo Next.js.

Consulte as documentações específicas para obter as instruções detalhadas:

- [Documentação do Frontend](./controle-alunos-web/README.md)
- [Documentação do Backend](./controle-alunos-api/README.md)

## Integrantes

- **Ester Martins**
- **Bruno Vital**

---

Desenvolvido como projeto acadêmico.