import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { getServerSession } from "@/lib/auth-guard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Curso = {
  id: number;
  nome?: string;
  titulo?: string;
};

type Nota = {
  id: number;
  valor: number | string;
};

type Estudante = {
  id: number;
  nome: string;
  email?: string | null;
  matricula: string;
  curso?: {
    id: number;
    nome: string;
  };
  notas?: Nota[];
};

function normalizeList<T>(res: T[] | { data?: T[] }): T[] {
  return Array.isArray(res) ? res : (res.data ?? []);
}

async function DashboardContent() {
  const session = await getServerSession();
  const isProfessor = session?.user.role === "PROFESSOR";

  let cursos: Curso[] = [];
  let estudantes: Estudante[] = [];
  let aprovados: Estudante[] = [];
  let reprovados: Estudante[] = [];

  try {
    const [cursosRes, estudantesRes, aprovadosRes, reprovadosRes] =
      await Promise.all([
        apiFetch<Curso[] | { data?: Curso[] }>("/cursos"),
        apiFetch<Estudante[] | { data?: Estudante[] }>("/estudantes"),
        apiFetch<Estudante[] | { data?: Estudante[] }>("/estudantes/aprovados"),
        apiFetch<Estudante[] | { data?: Estudante[] }>("/estudantes/reprovados"),
      ]);

    cursos = normalizeList(cursosRes);
    estudantes = normalizeList(estudantesRes);
    aprovados = normalizeList(aprovadosRes);
    reprovados = normalizeList(reprovadosRes);
  } catch (error) {
    const message = error instanceof Error ? error.message : "erro desconhecido";
    return (
      <p className="mt-4 text-sm text-destructive">
        Não foi possível carregar os indicadores ({message}).
      </p>
    );
  }

  if (isProfessor) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Painel do Professor</h1>
          <p className="mt-1 text-muted-foreground">
            Bem-vindo(a), {session?.user.name}. Acompanhe os indicadores gerais do sistema.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Cursos Cadastrados</CardDescription>
              <CardTitle className="text-3xl">{cursos.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <Link
                href="/cursos"
                className="text-xs font-medium text-primary hover:underline"
              >
                Gerenciar cursos →
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Estudantes Ativos</CardDescription>
              <CardTitle className="text-3xl">{estudantes.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <Link
                href="/estudantes"
                className="text-xs font-medium text-primary hover:underline"
              >
                Gerenciar estudantes →
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Aprovados (Média ≥ 7)</CardDescription>
              <CardTitle className="text-3xl text-emerald-600 dark:text-emerald-400">
                {aprovados.length}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-xs text-muted-foreground">
                Com base nas notas lançadas
              </span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Abaixo da Média</CardDescription>
              <CardTitle className="text-3xl text-destructive">
                {reprovados.length}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link
                href="/notas"
                className="text-xs font-medium text-primary hover:underline"
              >
                Lançar ou revisar notas →
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/notas">+ Lançar Notas</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/cursos">Gerenciar Cursos</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/estudantes">Gerenciar Estudantes</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Visão do Aluno vinculada pelo e-mail
  const meuPerfil = estudantes.find(
    (e) =>
      e.email &&
      session?.user.email &&
      e.email.trim().toLowerCase() === session.user.email.trim().toLowerCase()
  );

  const minhasNotas = meuPerfil?.notas ?? [];
  const somaNotas = minhasNotas.reduce((acc, n) => acc + Number(n.valor), 0);
  const mediaGeral = minhasNotas.length > 0 ? somaNotas / minhasNotas.length : 0;
  const aprovado = minhasNotas.length > 0 && mediaGeral >= 7;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Meu Desempenho</h1>
        <p className="mt-1 text-muted-foreground">
          Olá, {session?.user.name}. Confira o resumo da sua situação acadêmica.
        </p>
      </div>

      {!meuPerfil ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-base">Matrícula não vinculada</CardTitle>
            <CardDescription>
              Ainda não encontramos um cadastro de estudante associado ao e-mail{" "}
              <strong className="text-foreground">{session?.user.email}</strong>.
              Solicite ao professor o vínculo do seu e-mail no cadastro de estudantes.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Curso</CardDescription>
                <CardTitle className="text-lg">
                  {meuPerfil.curso?.nome ?? "—"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-xs text-muted-foreground">
                  Matrícula: {meuPerfil.matricula}
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Avaliações Lançadas</CardDescription>
                <CardTitle className="text-3xl">{minhasNotas.length}</CardTitle>
              </CardHeader>
              <CardContent>
                <Link
                  href="/notas"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Ver todas as notas →
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Média Geral</CardDescription>
                <CardTitle className="text-3xl">
                  {minhasNotas.length > 0 ? mediaGeral.toFixed(1) : "—"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-xs text-muted-foreground">
                  Média mínima para aprovação: 7.0
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Situação Atual</CardDescription>
                <CardTitle
                  className={`text-xl ${
                    minhasNotas.length === 0
                      ? "text-muted-foreground"
                      : aprovado
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-destructive"
                  }`}
                >
                  {minhasNotas.length === 0
                    ? "Sem notas"
                    : aprovado
                      ? "Aprovado"
                      : "Abaixo da média"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-xs text-muted-foreground">
                  Atualizado automaticamente
                </span>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-3">
            <Button asChild>
              <Link href="/notas">Consultar Minhas Notas</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/cursos">Ver Cursos</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-lg border bg-muted/40"
            />
          ))}
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}