import Link from "next/link";
import { apiFetch } from "@/lib/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Curso = {
  id: number;
  nome?: string;
  titulo?: string;
  descricao?: string | null;
};

type CursosResponse = Curso[] | { data?: Curso[] };

export default async function CursosPage() {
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

  const cursos: Curso[] = Array.isArray(body) ? body : (body.data ?? []);

  return (
    <div>
    <Link
  href="/dashboard"
  className="text-sm text-muted-foreground hover:text-foreground"
>
  Voltar ao Dashboard
</Link>
      <h1 className="text-2xl font-bold">Cursos</h1>
      <p className="mt-1 text-muted-foreground">Cursos cadastrados no sistema.</p>

      {cursos.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          Nenhum curso cadastrado ainda.
        </div>
      ) : (
        <div className="mt-6 rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Descrição</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cursos.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>{c.id}</TableCell>
                  <TableCell className="font-medium">{c.nome ?? c.titulo}</TableCell>
                  <TableCell className="text-muted-foreground">{c.descricao ?? "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
