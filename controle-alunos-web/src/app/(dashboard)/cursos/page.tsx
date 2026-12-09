import { Suspense } from "react";
import { apiFetch } from "@/lib/api";
import { getServerSession } from "@/lib/auth-guard";
import { CursoFilter } from "@/components/curso-filter";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CursoFormModal,
  DeleteCursoButton,
  type CursoItem,
} from "./curso-actions-ui";

type CursosResponse = CursoItem[] | { data?: CursoItem[] };
type SearchParamsPromise = Promise<{ cursoId?: string }>;

async function CursosContent({
  searchParams,
}: {
  searchParams: SearchParamsPromise;
}) {
  const [{ cursoId }, session] = await Promise.all([
    searchParams,
    getServerSession(),
  ]);

  const isProfessor = session?.user.role === "PROFESSOR";
  const cursoIdFiltro = cursoId ? Number(cursoId) : null;

  let body: CursosResponse;

  try {
    body = await apiFetch<CursosResponse>("/cursos");
  } catch (error) {
    const message = error instanceof Error ? error.message : "erro desconhecido";
    return (
      <div>
        <h1 className="text-2xl font-bold">Cursos</h1>
        <p className="mt-4 text-sm text-destructive">
          Não foi possível carregar os cursos ({message}).
        </p>
      </div>
    );
  }

  const cursos: CursoItem[] = Array.isArray(body) ? body : (body.data ?? []);
  const cursosVisiveis = cursoIdFiltro
    ? cursos.filter((c) => c.id === cursoIdFiltro)
    : cursos;

  return (
    <div>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Cursos</h1>
          <p className="mt-1 text-muted-foreground">
            {isProfessor
              ? "Gerencie os cursos cadastrados no sistema."
              : "Cursos disponíveis no sistema."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <CursoFilter cursos={cursos} />
          {isProfessor && <CursoFormModal />}
        </div>
      </div>

      {cursosVisiveis.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          {cursoIdFiltro
            ? "Nenhum curso encontrado para o filtro selecionado."
            : "Nenhum curso cadastrado ainda."}
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">ID</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Descrição</TableHead>
                {isProfessor && (
                  <TableHead className="w-40 text-right">Ações</TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {cursosVisiveis.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>{c.id}</TableCell>
                  <TableCell className="font-medium">
                    {c.nome ?? c.titulo}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {c.descricao || "—"}
                  </TableCell>
                  {isProfessor && (
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <CursoFormModal curso={c} />
                        <DeleteCursoButton curso={c} />
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

export default function CursosPage({
  searchParams,
}: {
  searchParams: SearchParamsPromise;
}) {
  return (
    <Suspense
      fallback={
        <div className="mt-6 h-64 w-full animate-pulse rounded-lg border bg-muted/40" />
      }
    >
      <CursosContent searchParams={searchParams} />
    </Suspense>
  );
}