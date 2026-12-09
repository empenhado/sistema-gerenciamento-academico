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
  DeleteEstudanteButton,
  EstudanteFormModal,
  type CursoOption,
  type EstudanteItem,
} from "./estudantes-actions-ui";

type EstudantesResponse = EstudanteItem[] | { data?: EstudanteItem[] };
type CursosResponse = CursoOption[] | { data?: CursoOption[] };
type SearchParamsPromise = Promise<{ cursoId?: string }>;

async function EstudantesContent({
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

  let estudantes: EstudanteItem[] = [];
  let cursos: CursoOption[] = [];

  try {
    const [estudantesRes, cursosRes] = await Promise.all([
      apiFetch<EstudantesResponse>("/estudantes"),
      apiFetch<CursosResponse>("/cursos"),
    ]);

    estudantes = Array.isArray(estudantesRes)
      ? estudantesRes
      : (estudantesRes.data ?? []);

    cursos = Array.isArray(cursosRes) ? cursosRes : (cursosRes.data ?? []);
  } catch (error) {
    const message = error instanceof Error ? error.message : "erro desconhecido";

    return (
      <div>
        <h1 className="text-2xl font-bold">Estudantes</h1>
        <p className="mt-4 text-sm text-destructive">
          Não foi possível carregar os estudantes ({message}).
        </p>
      </div>
    );
  }

  const estudantesPorPerfil = isProfessor
    ? estudantes
    : estudantes.filter((estudante) => {
        if (!estudante.email || !session?.user.email) return false;

        return (
          estudante.email.trim().toLowerCase() ===
          session.user.email.trim().toLowerCase()
        );
      });

  const estudantesVisiveis = cursoIdFiltro
    ? estudantesPorPerfil.filter((e) => Number(e.curso?.id) === cursoIdFiltro)
    : estudantesPorPerfil;

  return (
    <div>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Estudantes</h1>
          <p className="mt-1 text-muted-foreground">
            {isProfessor
              ? "Gerencie os estudantes cadastrados no sistema."
              : "Consulte seus dados acadêmicos."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isProfessor && <CursoFilter cursos={cursos} />}
          {isProfessor && <EstudanteFormModal cursos={cursos} />}
        </div>
      </div>

      {estudantesVisiveis.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          {cursoIdFiltro
            ? "Nenhum estudante encontrado para o curso selecionado."
            : isProfessor
              ? "Nenhum estudante cadastrado ainda."
              : "Nenhum cadastro de estudante foi encontrado vinculado ao seu e-mail."}
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">ID</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>E-mail</TableHead>
                <TableHead>Curso</TableHead>
                {isProfessor && (
                  <TableHead className="w-40 text-right">Ações</TableHead>
                )}
              </TableRow>
            </TableHeader>

            <TableBody>
              {estudantesVisiveis.map((estudante) => (
                <TableRow key={estudante.id}>
                  <TableCell>{estudante.id}</TableCell>
                  <TableCell className="font-medium">{estudante.nome}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {estudante.email || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {estudante.curso?.nome ?? "—"}
                  </TableCell>

                  {isProfessor && (
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <EstudanteFormModal
                          estudante={estudante}
                          cursos={cursos}
                        />
                        <DeleteEstudanteButton estudante={estudante} />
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

export default function EstudantesPage({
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
      <EstudantesContent searchParams={searchParams} />
    </Suspense>
  );
}