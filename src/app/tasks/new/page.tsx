//Página de criação

import Link from "next/link";
import { TaskForm } from "@/components/task-form";

export default function NewTaskPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <div className="mb-6">
        <Link href="/" className="text-sm text-gray-600 underline">
          Voltar para a listagem
        </Link>
      </div>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">Nova tarefa</h1>
        <p className="mt-1 text-sm text-gray-600">
          Preencha os dados para criar uma nova tarefa.
        </p>
      </div>

      <TaskForm mode="create" />
    </main>
  );
}
