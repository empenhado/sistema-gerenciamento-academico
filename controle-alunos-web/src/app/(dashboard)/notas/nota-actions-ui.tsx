"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const comboboxRef = useRef<HTMLDivElement>(null);

  const estudanteInicial = useMemo(
    () => estudantes.find((e) => e.id === nota?.estudanteId) ?? null,
    [estudantes, nota?.estudanteId],
  );

  const [selectedEstudante, setSelectedEstudante] =
    useState<EstudanteOption | null>(estudanteInicial);
  const [busca, setBusca] = useState(
    estudanteInicial ? estudanteInicial.email || estudanteInicial.nome : "",
  );

  const isEditing = Boolean(nota);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        comboboxRef.current &&
        !comboboxRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  const estudantesFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return estudantes;

    return estudantes.filter((est) => {
      const email = (est.email ?? "").toLowerCase();
      const nome = est.nome.toLowerCase();
      return email.includes(termo) || nome.includes(termo);
    });
  }, [estudantes, busca]);

  function abrirModal() {
    setSelectedEstudante(estudanteInicial);
    setBusca(
      estudanteInicial ? estudanteInicial.email || estudanteInicial.nome : "",
    );
    setDropdownOpen(false);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!selectedEstudante) {
      toast.error("Selecione um estudante na lista.");
      return;
    }

    const formData = new FormData(e.currentTarget);
    formData.set("estudante_id", String(selectedEstudante.id));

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
        onClick={abrirModal}
      >
        {isEditing ? "Editar" : "+ Lançar Nota"}
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg border bg-background p-6 text-left shadow-lg">
            <h2 className="text-lg font-semibold">
              {isEditing ? "Editar Nota" : "Lançar Nova Nota"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {isEditing
                ? "Pesquise pelo e-mail ou nome do estudante e altere a nota."
                : "Digite o e-mail ou nome do estudante para filtrar e informe a nota (0 a 10)."}
            </p>

            {estudantes.length === 0 ? (
              <div className="mt-4 space-y-4">
                <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
                  Nenhum estudante disponível para este filtro.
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
                <div ref={comboboxRef} className="relative space-y-2">
                  <label
                    htmlFor={`busca-estudante-${nota?.id ?? "new"}`}
                    className="text-sm font-medium"
                  >
                    Estudante (digite e-mail ou nome) *
                  </label>

                  <div className="relative">
                    <Input
                      id={`busca-estudante-${nota?.id ?? "new"}`}
                      type="text"
                      autoComplete="off"
                      value={busca}
                      placeholder="Ex: aluno@teste.com ou nome..."
                      onFocus={() => setDropdownOpen(true)}
                      onChange={(e) => {
                        setBusca(e.target.value);
                        setSelectedEstudante(null);
                        setDropdownOpen(true);
                      }}
                    />

                    {busca && (
                      <button
                        type="button"
                        onClick={() => {
                          setBusca("");
                          setSelectedEstudante(null);
                          setDropdownOpen(true);
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                      >
                        Limpar
                      </button>
                    )}
                  </div>

                  {selectedEstudante && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400">
                      Selecionado: <strong>{selectedEstudante.nome}</strong>
                      {selectedEstudante.email
                        ? ` (${selectedEstudante.email})`
                        : " (sem e-mail)"}{" "}
                      — {selectedEstudante.curso?.nome ?? "Sem curso"}
                    </p>
                  )}

                  {dropdownOpen && (
                    <div className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-md border bg-popover p-1 shadow-md">
                      {estudantesFiltrados.length === 0 ? (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          Nenhum estudante encontrado.
                        </div>
                      ) : (
                        estudantesFiltrados.map((est) => {
                          const isSelected = selectedEstudante?.id === est.id;
                          return (
                            <button
                              key={est.id}
                              type="button"
                              onClick={() => {
                                setSelectedEstudante(est);
                                setBusca(est.email || est.nome);
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full flex-col rounded-sm px-3 py-2 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground ${
                                isSelected ? "bg-accent font-medium" : ""
                              }`}
                            >
                              <span>
                                {est.email
                                  ? est.email
                                  : `${est.nome} (sem e-mail)`}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {est.nome} • {est.curso?.nome ?? "Sem curso"}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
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
          <div className="w-full max-w-sm rounded-lg border bg-background p-6 text-left shadow-lg">
            <h2 className="text-lg font-semibold">Excluir Nota</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tem certeza que deseja excluir a nota{" "}
              <strong className="text-foreground">
                {Number(nota.valor).toFixed(1)}
              </strong>{" "}
              de <strong className="text-foreground">{estudanteNome}</strong>?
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
