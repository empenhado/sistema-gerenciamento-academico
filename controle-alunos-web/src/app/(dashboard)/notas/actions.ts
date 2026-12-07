"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { apiFetch } from "@/lib/api";
import { requireProfessor } from "@/lib/auth-guard";

const notaSchema = z.object({
  estudante_id: z.coerce
    .number({ message: "Selecione um estudante válido." })
    .int()
    .positive("Selecione um estudante."),
  valor: z.coerce
    .number({ message: "Informe um valor numérico para a nota." })
    .min(0, "A nota não pode ser menor que 0.")
    .max(10, "A nota não pode ser maior que 10."),
});

export type ActionResponse = {
  success: boolean;
  message: string;
};

export async function criarNotaAction(formData: FormData): Promise<ActionResponse> {
  try {
    await requireProfessor();

    const parsed = notaSchema.safeParse({
      estudante_id: formData.get("estudante_id"),
      valor: formData.get("valor"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "Dados inválidos.",
      };
    }

    await apiFetch("/notas", {
      method: "POST",
      body: JSON.stringify(parsed.data),
    });

    revalidatePath("/notas");
    revalidatePath("/estudantes");
    revalidatePath("/dashboard");
    return { success: true, message: "Nota lançada com sucesso!" };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao lançar nota.",
    };
  }
}

export async function atualizarNotaAction(
  id: number,
  formData: FormData
): Promise<ActionResponse> {
  try {
    await requireProfessor();

    const parsed = notaSchema.safeParse({
      estudante_id: formData.get("estudante_id"),
      valor: formData.get("valor"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "Dados inválidos.",
      };
    }

    await apiFetch(`/notas/${id}`, {
      method: "PUT",
      body: JSON.stringify(parsed.data),
    });

    revalidatePath("/notas");
    revalidatePath("/estudantes");
    return { success: true, message: "Nota atualizada com sucesso!" };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao atualizar nota.",
    };
  }
}

export async function excluirNotaAction(id: number): Promise<ActionResponse> {
  try {
    await requireProfessor();

    await apiFetch(`/notas/${id}`, {
      method: "DELETE",
    });

    revalidatePath("/notas");
    revalidatePath("/estudantes");
    revalidatePath("/dashboard");
    return { success: true, message: "Nota excluída com sucesso!" };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao excluir nota.",
    };
  }
}