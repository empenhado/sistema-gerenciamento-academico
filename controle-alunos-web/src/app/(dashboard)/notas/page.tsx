import { Suspense } from "react";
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
  DeleteNotaButton,
  NotaFormModal,
  type EstudanteOption,
  type NotaItem,
} from "./nota-actions-ui";

async function NotasContent() {
  const session = await getServerSession();
  const isProfessor = session?.user.role === "PROFESSOR";

  let notas: NotaItem[] = [];
  let estudantes: EstudanteOption[] = [];

  try {
    const [notasRes, estudantesRes] = await Promise.all([
      apiFetch<NotaItem[]>("/notas"),
      apiFetch<EstudanteOption[]>("/estudantes"),
    ]);

    notas = Array.isArray(notasRes) ? notasRes : [];
    estudantes = Array.isArray(estudantesRes) ? estudantesRes : [];
  } catch (error) {
    const message = error instanceof Error ? error.message : "erro desconhecido";
    return (
      <p className="mt-4 text-sm text-destructive">
        Não foi possível carregar as notas ({message}).
      </p>
    );
  }

  const estudantesMap = new Map(estudantes.map((e) => [e.id, e]));

  const notasVisiveis = isProfessor
    ? notas
    : notas.filter((n) => {
        const est = estudantesMap.get(n.estudanteId) ?? n.estudante;
        if (!est?.email || !session?.user.email) return false;
        return est.email.trim().toLowerCase() === session.user.email.trim().toLowerCase();
      });

  return (
    <>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notas</h1>
          <p className="mt-1 text-muted-foreground">
            {isProfessor
              ? "Gerencie as avaliações lançadas para os estudantes."
              : "Consulte suas notas registradas no sistema."}
          </p>
        </div>

        {isProfessor && <NotaFormModal estudantes={estudantes} />}
      </div>

      {notasVisiveis.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          {isProfessor
            ? "Nenhuma nota lançada ainda."
            : "Nenhuma nota encontrada vinculada ao seu e-mail."}
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">ID</TableHead>
                <TableHead>Estudante</TableHead>
                <TableHead>Matrícula</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Nota</TableHead>
                <TableHead>Situação</TableHead>
                {isProfessor && <TableHead className="w-40 text-right">Ações</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {notasVisiveis.map((nota) => {
                const estudanteCompleto = estudantesMap.get(nota.estudanteId);
                const nomeEstudante =
                  estudanteCompleto?.nome ??
                  nota.estudante?.nome ??
                  `Estudante #${nota.estudanteId}`;
                const matricula =
                  estudanteCompleto?.matricula ?? nota.estudante?.matricula ?? "—";
                const nomeCurso = estudanteCompleto?.curso?.nome ?? "—";
                const valorNumerico = Number(nota.valor);
                const aprovado = valorNumerico >= 7;

                return (
                  <TableRow key={nota.id}>
                    <TableCell>{nota.id}</TableCell>
                    <TableCell className="font-medium">{nomeEstudante}</TableCell>
                    <TableCell className="text-muted-foreground">{matricula}</TableCell>
                    <TableCell className="text-muted-foreground">{nomeCurso}</TableCell>
                    <TableCell className="font-semibold">
                      {valorNumerico.toFixed(1)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          aprovado
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {aprovado ? "Aprovado" : "Abaixo da média"}
                      </span>
                    </TableCell>
                    {isProfessor && (
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <NotaFormModal estudantes={estudantes} nota={nota} />
                          <DeleteNotaButton
                            nota={nota}
                            estudanteNome={nomeEstudante}
                          />
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
}

export default function NotasPage() {
  return (
    <div>
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Voltar ao Dashboard
      </Link>

      <Suspense
        fallback={
          <div className="mt-6 h-64 w-full animate-pulse rounded-lg border bg-muted/40" />
        }
      >
        <NotasContent />
      </Suspense>
    </div>
  );
}