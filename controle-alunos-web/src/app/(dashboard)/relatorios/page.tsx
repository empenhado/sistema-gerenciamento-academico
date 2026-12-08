import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { getServerSession } from "@/lib/auth-guard";

type Nota = {
  id: number;
  valor: number;
};

type Estudante = {
  id: number;
  nome: string;
  email: string;
  notas: Nota[];
};

function calcularMedia(notas: Nota[]) {
  if (!notas || notas.length === 0) return 0;

  const total = notas.reduce(
    (soma, nota) => soma + Number(nota.valor),
    0
  );

  return total / notas.length;
}

function ListaEstudantes({
  titulo,
  estudantes,
  aprovado,
}: {
  titulo: string;
  estudantes: Estudante[];
  aprovado: boolean;
}) {
  return (
    <section className="rounded-lg border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{titulo}</h2>
        <span className="rounded-full bg-muted px-3 py-1 text-sm">
          {estudantes.length} estudante(s)
        </span>
      </div>

      {estudantes.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Nenhum estudante nesta categoria.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th className="pb-3 pr-4 font-medium">Estudante</th>
                <th className="pb-3 pr-4 font-medium">E-mail</th>
                <th className="pb-3 pr-4 font-medium">Média</th>
                <th className="pb-3 font-medium">Situação</th>
              </tr>
            </thead>

            <tbody>
              {estudantes.map((estudante) => {
                const media = calcularMedia(estudante.notas ?? []);

                return (
                  <tr key={estudante.id} className="border-b last:border-0">
                    <td className="py-3 pr-4 font-medium">
                      {estudante.nome}
                    </td>

                    <td className="py-3 pr-4 text-muted-foreground">
                      {estudante.email}
                    </td>

                    <td className="py-3 pr-4">
                      {media.toFixed(2)}
                    </td>

                    <td className="py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          aprovado
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {aprovado ? "Aprovado" : "Reprovado"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function RelatoriosPage() {
  const session = await getServerSession();

  if (!session || session.user.role !== "PROFESSOR") {
    redirect("/dashboard");
  }

  let aprovados: Estudante[] = [];
  let reprovados: Estudante[] = [];

  try {
    const [aprovadosRes, reprovadosRes] = await Promise.all([
      apiFetch<Estudante[]>("/estudantes/aprovados"),
      apiFetch<Estudante[]>("/estudantes/reprovados"),
    ]);

    aprovados = Array.isArray(aprovadosRes) ? aprovadosRes : [];
    reprovados = Array.isArray(reprovadosRes) ? reprovadosRes : [];
  } catch {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Relatórios</h1>

        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Não foi possível carregar os relatórios. Verifique se a API está
          funcionando e tente novamente.
        </p>
      </div>
    );
  }

  const total = aprovados.length + reprovados.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Relatórios</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Acompanhe o desempenho acadêmico dos estudantes.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Total de estudantes
          </p>
          <p className="mt-2 text-3xl font-bold">{total}</p>
        </div>

        <div className="rounded-lg border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Aprovados
          </p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {aprovados.length}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Reprovados
          </p>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {reprovados.length}
          </p>
        </div>
      </div>

      <ListaEstudantes
        titulo="Estudantes aprovados"
        estudantes={aprovados}
        aprovado={true}
      />

      <ListaEstudantes
        titulo="Estudantes reprovados"
        estudantes={reprovados}
        aprovado={false}
      />

      <p className="text-xs text-muted-foreground">
        A média mínima para aprovação é 7,00.
      </p>
    </div>
  );
}