/**
 * Configura a instância principal do Better Auth no servidor, conectando-o ao
 * banco de dados PostgreSQL e habilitando a autenticação por e-mail e senha.
 */
import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),
  emailAndPassword: {
    enabled: true,
  },
});