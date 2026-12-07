/**
 * Cria o cliente do Better Auth para uso nos Client Components do navegador,
 * fornecendo métodos e hooks reativos para login, registro, logout e sessão.
 */
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
});

export const signUp = authClient.signUp;
export const signIn = authClient.signIn;
export const signOut = authClient.signOut;