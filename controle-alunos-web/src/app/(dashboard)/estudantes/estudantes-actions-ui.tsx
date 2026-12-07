
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  atualizarEstudanteAction,
  criarEstudanteAction,
  excluirEstudanteAction,
} from "./actions";

export type CursoOption = {
  id: number;
  nome?: string;
  titulo?: string;
};

export type EstudanteItem = {
  id: number;
  nome: string;
  email: string;
  cursoId?: number;
  curso?: {
    id: number;
    nome: string;
  } | null;
};

export function EstudanteFormModal({
  estudante,
  cursos,
}: {
  estudante?: EstudanteItem;
  cursos: CursoOption[];
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isEditing = Boolean(estudante);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    setLoading(true);

    const result =
      isEditing && estudante
        ? await atualizarEstudanteAction(estudante.id, formData)
        : await criarEstudanteAction(formData);

    setLoading(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    setOpen(false);
  }

  return (
    <>
      <Button
        variant={isEditing ? "outline" : "default"}
        size={isEditing ? "sm" : "default"}
        onClick={() => setOpen(true)}
      >
        {isEditing ? "Editar" : "+ Novo Estudante"}
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg border bg-background p-6 shadow-lg">
            <h2 className="text-lg font-semibold">
              {isEditing ? "Editar Estudante" : "Novo Estudante"}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {isEditing
                ? "Atualize as informações do estudante abaixo."
                : "Preencha os dados para cadastrar um novo estudante."}
            </p>

            {cursos.length === 0 ? (
              <div className="mt-4 space-y-4">
                <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
                  Nenhum curso cadastrado. Cadastre um curso antes de adicionar
                  estudantes.
                </p>

                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOpen(false)}
                  >
                    Fechar
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor={`nome-${estudante?.id ?? "new"}`}
                    className="text-sm font-medium"
                  >
                    Nome completo *
                  </label>
                  <Input
                    id={`nome-${estudante?.id ?? "new"}`}
                    name="nome"
                    defaultValue={estudante?.nome ?? ""}
                    required
                    placeholder="Nome do estudante"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor={`email-${estudante?.id ?? "new"}`}
                    className="text-sm font-medium"
                  >
                    E-mail *
                  </label>
                  <Input
                    id={`email-${estudante?.id ?? "new"}`}
                    name="email"
                    type="email"
                    defaultValue={estudante?.email ?? ""}
                    required
                    placeholder="estudante@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor={`curso-${estudante?.id ?? "new"}`}
                    className="text-sm font-medium"
                  >
                    Curso *
                  </label>
                  <select
                    id={`curso-${estudante?.id ?? "new"}`}
                    name="curso_id"
                    defaultValue={
                      estudante?.curso?.id ?? estudante?.cursoId ?? ""
                    }
                    required
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="" disabled>
                      Selecione um curso...
                    </option>
                    {cursos.map((curso) => (
                      <option key={curso.id} value={curso.id}>
                        {curso.nome ?? curso.titulo ?? `Curso ${curso.id}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={loading}
                    onClick={() => setOpen(false)}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? "Salvando..." : "Salvar"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function DeleteEstudanteButton({
  estudante,
}: {
  estudante: EstudanteItem;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    const result = await excluirEstudanteAction(estudante.id);
    setLoading(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    setConfirmOpen(false);
  }

  return (
    <>
      <Button
        variant="destructive"
        size="sm"
        onClick={() => setConfirmOpen(true)}
      >
        Excluir
      </Button>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-lg border bg-background p-6 shadow-lg">
            <h2 className="text-lg font-semibold">Excluir Estudante</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Tem certeza que deseja excluir o estudante{" "}
              <strong className="text-foreground">{estudante.nome}</strong>?
              Esta ação não pode ser desfeita.
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={loading}
                onClick={() => setConfirmOpen(false)}
              >
                Cancelar
              </Button>

              <Button
                type="button"
                variant="destructive"
                disabled={loading}
                onClick={handleDelete}
              >
                {loading ? "Excluindo..." : "Confirmar Exclusão"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
