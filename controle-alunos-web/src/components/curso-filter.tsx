"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export type CursoFilterOption = {
  id: number;
  nome?: string;
  titulo?: string;
};

export function CursoFilter({ cursos }: { cursos: CursoFilterOption[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCursoId = searchParams.get("cursoId") ?? "";

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("cursoId", value);
    } else {
      params.delete("cursoId");
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="filtro-curso"
        className="whitespace-nowrap text-sm font-medium text-muted-foreground"
      >
        Curso:
      </label>
      <select
        id="filtro-curso"
        value={currentCursoId}
        onChange={(e) => handleChange(e.target.value)}
        className="h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        <option value="">Todos os cursos</option>
        {cursos.map((curso) => (
          <option key={curso.id} value={String(curso.id)}>
            {curso.nome ?? curso.titulo ?? `Curso #${curso.id}`}
          </option>
        ))}
      </select>
    </div>
  );
}