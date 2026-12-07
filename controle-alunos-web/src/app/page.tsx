import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const destaques = [
  {
    titulo: "Para Professores",
    texto: "Cadastre, edite e organize cursos, acompanhando os alunos de cada turma.",
  },
  {
    titulo: "Para Alunos",
    texto: "Explore o catálogo de cursos disponíveis e consulte suas turmas ativas.",
  },
  {
    titulo: "Notas e Médias",
    texto: "Lance notas e consulte médias, aprovados e reprovados em um só lugar.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <span className="flex items-center gap-2 font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">
            E
          </span>
          EduGestão
        </span>
        <nav className="flex items-center gap-2">
          <Button variant="ghost" nativeButton={false} render={<Link href="/login" />}>
            Entrar
          </Button>
          <Button nativeButton={false} render={<Link href="/cadastro" />}>
            Criar Conta
          </Button>
        </nav>
      </header>

      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center">
        <Badge variant="secondary">Plataforma de Cursos e Gerenciamento de Alunos</Badge>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Organize turmas, controle notas e acompanhe alunos sem planilhas manuais.
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Uma solução centralizada para gerenciar cursos, estudantes e notas, com
          acompanhamento de médias, aprovados e reprovados.
        </p>
        <div className="mt-8 flex gap-3">
          <Button size="lg" nativeButton={false} render={<Link href="/cadastro" />}>
            Começar Agora
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="/login" />}
          >
            Já tenho cadastro
          </Button>
        </div>

        <div className="mt-16 grid w-full gap-4 sm:grid-cols-3">
          {destaques.map((d) => (
            <div key={d.titulo} className="rounded-lg border p-4 text-left">
              <h3 className="text-sm font-semibold">{d.titulo}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{d.texto}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}