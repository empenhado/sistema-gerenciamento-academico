"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { apiFetch } from "@/lib/api";
import { requireProfessor } from "@/lib/auth-guard";

const cursoSchema = z.object({
  nome: z.string().trim().min(1, "O nome do curso é obrigatório."),
  descricao: z.string().trim().optional(),
});

export type ActionResponse = {
  success: boolean;
  message: string;
};

export async function criarCursoAction(formData: FormData): Promise<ActionResponse> {
  try {
    await requireProfessor();

    const parsed = cursoSchema.safeParse({
      nome: formData.get("nome"),
      descricao: formData.get("descricao") || undefined,
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "Dados inválidos.",
      };
    }

    await apiFetch("/cursos", {
      method: "POST",
      body: JSON.stringify(parsed.data),
    });

    revalidatePath("/cursos");
    revalidatePath("/dashboard");
    return { success: true, message: "Curso cadastrado com sucesso!" };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao cadastrar curso.",
    };
  }
}

export async function atualizarCursoAction(
  id: number,
  formData: FormData
): Promise<ActionResponse> {
  try {
    await requireProfessor();

    const parsed = cursoSchema.safeParse({
      nome: formData.get("nome"),
      descricao: formData.get("descricao") || undefined,
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "Dados inválidos.",
      };
    }

    await apiFetch(`/cursos/${id}`, {
      method: "PUT",
      body: JSON.stringify(parsed.data),
    });

    revalidatePath("/cursos");
    return { success: true, message: "Curso atualizado com sucesso!" };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao atualizar curso.",
    };
  }
}

export async function excluirCursoAction(id: number): Promise<ActionResponse> {
  try {
    await requireProfessor();

    await apiFetch(`/cursos/${id}`, {
      method: "DELETE",
    });

    revalidatePath("/cursos");
    revalidatePath("/dashboard");
    return { success: true, message: "Curso excluído com sucesso!" };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao excluir curso.",
    };
  }
}