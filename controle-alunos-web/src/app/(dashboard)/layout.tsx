import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";

type MenuLink = {
  href: string;
  label: string;
  professorOnly?: boolean;
};

const links: MenuLink[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/cursos", label: "Cursos" },
  { href: "/estudantes", label: "Estudantes" },
  { href: "/notas", label: "Notas" },
  { href: "/relatorios", label: "Relatórios", professorOnly: true },
];

async function ProtectedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) redirect("/login");

  const isProfessor = session.user.role === "PROFESSOR";

  const visibleLinks = links.filter(
    (link) => !link.professorOnly || isProfessor
  );

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b px-6 py-3">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="font-semibold text-primary">
            EduGestão
          </Link>

          <nav className="flex gap-4 text-sm">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {isProfessor ? "Professor" : "Aluno"}
          </span>

          <span className="text-muted-foreground">
            {session.user.name}
          </span>

          <LogoutButton />
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-6">{children}</main>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
          Carregando painel...
        </div>
      }
    >
      <ProtectedShell>{children}</ProtectedShell>
    </Suspense>
  );
}