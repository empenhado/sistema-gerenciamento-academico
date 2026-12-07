"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  atualizarNotaAction,
  criarNotaAction,
  excluirNotaAction,
} from "./actions";

export type EstudanteOption = {
  id: number;
  nome: string;
  email?: string | null;
  matricula: string;
  curso?: {
    id: number;
    nome: string;
  };
};

export type NotaItem = {
  id: number;
  valor: number;
  estudanteId: number;
  estudante?: {
    id: number;
    nome: string;
    email?: string | null;
    matricula: string;
    cursoId: number;
  };
};

export function NotaFormModal({
  estudantes,
  nota,
}: {
  estudantes: EstudanteOption[];
  nota?: NotaItem;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isEditing = Boolean(nota);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLoading(true);

    const result =
      isEditing && nota
        ? await atualizarNotaAction(nota.id, formData)
        : await criarNotaAction(formData);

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
        {isEditing ? "Editar" : "+ Lançar Nota"}
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg border bg-background p-6 shadow-lg">
            <h2 className="text-lg font-semibold">
              {isEditing ? "Editar Nota" : "Lançar Nova Nota"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {isEditing
                ? "Altere o estudante ou o valor da avaliação."
                : "Selecione o estudante e informe a nota (0 a 10)."}
            </p>

            {estudantes.length === 0 ? (
              <div className="mt-4 space-y-4">
                <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
                  Nenhum estudante cadastrado ainda. Cadastre um estudante antes de lançar notas.
                </p>
                <div className="flex justify-end">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Fechar
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor={`estudante-${nota?.id ?? "new"}`}
                    className="text-sm font-medium"
                  >
                    Estudante *
                  </label>
                  <select
                    id={`estudante-${nota?.id ?? "new"}`}
                    name="estudante_id"
                    defaultValue={nota?.estudanteId ?? ""}
                    required
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="" disabled>
                      Selecione um estudante...
                    </option>
                    {estudantes.map((est) => (
                      <option key={est.id} value={est.id}>
                        {est.nome} ({est.matricula})
                        {est.curso?.nome ? ` — ${est.curso.nome}` : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor={`valor-${nota?.id ?? "new"}`}
                    className="text-sm font-medium"
                  >
                    Valor da Nota (0 a 10) *
                  </label>
                  <Input
                    id={`valor-${nota?.id ?? "new"}`}
                    name="valor"
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    defaultValue={nota ? Number(nota.valor) : ""}
                    required
                    placeholder="Ex: 8.5"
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
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function DeleteNotaButton({
  nota,
  estudanteNome,
}: {
  nota: NotaItem;
  estudanteNome: string;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    const result = await excluirNotaAction(nota.id);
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
            <h2 className="text-lg font-semibold">Excluir Nota</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tem certeza que deseja excluir a nota{" "}
              <strong className="text-foreground">{Number(nota.valor).toFixed(1)}</strong> de{" "}
              <strong className="text-foreground">{estudanteNome}</strong>?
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