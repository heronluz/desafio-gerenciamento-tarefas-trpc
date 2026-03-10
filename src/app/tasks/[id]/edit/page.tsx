//Página de edição

import Link from "next/link";
import { notFound } from "next/navigation";
import { createCaller } from "@/server/api/root";
import { TaskForm } from "@/components/task-form";

type EditTaskPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditTaskPage({ params }: EditTaskPageProps) {
  const { id } = await params;
  const caller = createCaller({});

  let task;

  try {
    task = await caller.task.byId({ id });
  } catch {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <div className="mb-6">
        <Link href="/" className="text-sm text-gray-600 underline">
          Voltar para a listagem
        </Link>
      </div>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">Editar tarefa</h1>
        <p className="mt-1 text-sm text-gray-600">
          Atualize os dados da tarefa selecionada.
        </p>
      </div>

      <TaskForm
        mode="edit"
        taskId={task.id}
        initialValues={{
          titulo: task.titulo,
          descricao: task.descricao,
        }}
      />
    </main>
  );
}
