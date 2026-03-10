//Caso editar uma tarefa inexistente.

import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-2xl p-8 text-center">
      <h1 className="text-3xl font-bold">Página não encontrada</h1>
      <p className="mt-3 text-sm text-gray-600">
        A tarefa que você tentou acessar não existe ou foi removida.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
      >
        Voltar para a listagem
      </Link>
    </main>
  );
}
