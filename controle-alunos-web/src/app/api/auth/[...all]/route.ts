/**
 * Expõe os endpoints HTTP (GET e POST) do Better Auth no App Router do Next.js
 * para processar requisições de cadastro, login, logout e verificação de sessão.
 */
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);