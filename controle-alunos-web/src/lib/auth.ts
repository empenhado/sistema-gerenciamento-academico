/**
 * Configura a instância principal do Better Auth no servidor, conectando-o ao
 * banco de dados PostgreSQL e habilitando a autenticação por e-mail e senha.
 */
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "ALUNO",
        input: true,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user, context) => {
          if (user.role === "PROFESSOR") {
            const secretCode = context?.body?.professorCode;

            if (!secretCode || secretCode !== process.env.PROFESSOR_SECRET_CODE) {
              throw new APIError("FORBIDDEN", {
                message: "Código de autorização de professor inválido.",
              });
            }
          }

          return {
            data: {
              ...user,
              role: user.role === "PROFESSOR" ? "PROFESSOR" : "ALUNO",
            },
          };
        },
      },
    },
  },
});