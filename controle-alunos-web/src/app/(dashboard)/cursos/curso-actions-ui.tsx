"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  atualizarCursoAction,
  criarCursoAction,
  excluirCursoAction,
} from "./actions";

export type CursoItem = {
  id: number;
  nome?: string;
  titulo?: string;
  descricao?: string | null;
};

export function CursoFormModal({ curso }: { curso?: CursoItem }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isEditing = Boolean(curso);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLoading(true);

    const result = isEditing && curso
      ? await atualizarCursoAction(curso.id, formData)
      : await criarCursoAction(formData);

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
        {isEditing ? "Editar" : "+ Novo Curso"}
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg border bg-background p-6 shadow-lg">
            <h2 className="text-lg font-semibold">
              {isEditing ? "Editar Curso" : "Novo Curso"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {isEditing
                ? "Atualize as informações do curso abaixo."
                : "Preencha os dados para cadastrar um novo curso."}
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="space-y-2">
                <label htmlFor={`nome-${curso?.id ?? "new"}`} className="text-sm font-medium">
                  Nome do curso *
                </label>
                <Input
                  id={`nome-${curso?.id ?? "new"}`}
                  name="nome"
                  defaultValue={curso?.nome ?? curso?.titulo ?? ""}
                  required
                  placeholder="Ex: Sistemas para Internet"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor={`desc-${curso?.id ?? "new"}`} className="text-sm font-medium">
                  Descrição
                </label>
                <textarea
                  id={`desc-${curso?.id ?? "new"}`}
                  name="descricao"
                  rows={3}
                  defaultValue={curso?.descricao ?? ""}
                  placeholder="Breve descrição da ementa ou turno (opcional)"
                  className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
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
          </div>
        </div>
      )}
    </>
  );
}

export function DeleteCursoButton({ curso }: { curso: CursoItem }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    const result = await excluirCursoAction(curso.id);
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
            <h2 className="text-lg font-semibold">Excluir Curso</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tem certeza que deseja excluir o curso{" "}
              <strong className="text-foreground">{curso.nome ?? curso.titulo}</strong>? Esta ação
              não pode ser desfeita.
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