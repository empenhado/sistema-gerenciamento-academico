import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { getServerSession } from "@/lib/auth-guard";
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

export default async function CursosPage() {
  const session = await getServerSession();
  const isProfessor = session?.user.role === "PROFESSOR";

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

  return (
    <div>
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Voltar ao Dashboard
      </Link>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Cursos</h1>
          <p className="mt-1 text-muted-foreground">
            {isProfessor
              ? "Gerencie os cursos cadastrados no sistema."
              : "Cursos disponíveis no sistema."}
          </p>
        </div>

        {isProfessor && <CursoFormModal />}
      </div>

      {cursos.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          Nenhum curso cadastrado ainda.
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">ID</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Descrição</TableHead>
                {isProfessor && <TableHead className="w-40 text-right">Ações</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {cursos.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>{c.id}</TableCell>
                  <TableCell className="font-medium">{c.nome ?? c.titulo}</TableCell>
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