
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { apiFetch } from "@/lib/api";
import { requireProfessor } from "@/lib/auth-guard";

const estudanteSchema = z.object({
  nome: z.string().trim().min(1, "O nome do estudante é obrigatório."),
  email: z.string().trim().email("Informe um e-mail válido."),
  curso_id: z.coerce
    .number()
    .int()
    .positive("Selecione um curso válido."),
});

export type ActionResponse = {
  success: boolean;
  message: string;
};

export async function criarEstudanteAction(
  formData: FormData
): Promise<ActionResponse> {
  try {
    await requireProfessor();

    const parsed = estudanteSchema.safeParse({
      nome: formData.get("nome"),
      email: formData.get("email"),

      curso_id: formData.get("curso_id"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "Dados inválidos.",
      };
    }

    await apiFetch("/estudantes", {
      method: "POST",
      body: JSON.stringify(parsed.data),
    });

    revalidatePath("/estudantes");
    revalidatePath("/cursos");
    revalidatePath("/notas");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: "Estudante cadastrado com sucesso!",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Erro ao cadastrar estudante.",
    };
  }
}

export async function atualizarEstudanteAction(
  id: number,
  formData: FormData
): Promise<ActionResponse> {
  try {
    await requireProfessor();

    if (!Number.isInteger(id) || id <= 0) {
      return {
        success: false,
        message: "Identificador de estudante inválido.",
      };
    }

    const parsed = estudanteSchema.safeParse({
      nome: formData.get("nome"),
      email: formData.get("email"),
      curso_id: formData.get("curso_id"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "Dados inválidos.",
      };
    }

    await apiFetch(`/estudantes/${id}`, {
      method: "PUT",
      body: JSON.stringify(parsed.data),
    });

    revalidatePath("/estudantes");
    revalidatePath("/notas");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: "Estudante atualizado com sucesso!",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Erro ao atualizar estudante.",
    };
  }
}

export async function excluirEstudanteAction(
  id: number
): Promise<ActionResponse> {
  try {
    await requireProfessor();

    if (!Number.isInteger(id) || id <= 0) {
      return {
        success: false,
        message: "Identificador de estudante inválido.",
      };
    }

    await apiFetch(`/estudantes/${id}`, {
      method: "DELETE",
    });

    revalidatePath("/estudantes");
    revalidatePath("/notas");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: "Estudante excluído com sucesso!",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Erro ao excluir estudante.",
    };
  }
}
