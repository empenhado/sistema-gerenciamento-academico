import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function getServerSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireProfessor() {
  const session = await getServerSession();

  if (!session) {
    throw new Error("Você precisa estar autenticado para realizar esta ação.");
  }

  if (session.user.role !== "PROFESSOR") {
    throw new Error("Acesso negado: apenas professores podem modificar registros.");
  }

  return session;
}