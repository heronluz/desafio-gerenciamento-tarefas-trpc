//componente da listagem

"use client"; // precisa ser client porque usa useState, usa mutation do tRPC e reage ao clique de excluir

import Link from "next/link";
import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { formatDate } from "@/lib/formatters";
import type { Task } from "@/types/task";

type TaskListProps = {
  initialTasks: Task[]; //tarefas vem do servidor, pela page.tsx
};

export function TaskList({ initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks); //inicializa a lista no cliente usando os dados do SSR
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  //mutation de exclusão
  const deleteTaskMutation = trpc.task.delete.useMutation({
    onSuccess: (deletedTask) => {
      //remove a tarefa do estado local e mostra feedback positivo
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== deletedTask.id),
      );

      setFeedback({
        type: "success",
        message: "Tarefa removida com sucesso.",
      });
    },
    onError: (error) => {
      //mostra erro vindo do backend
      setFeedback({
        type: "error",
        message: error.message || "Erro ao remover tarefa.",
      });
    },
  });

  function handleDelete(taskId: string) {
    setFeedback(null);
    deleteTaskMutation.mutate({ id: taskId });
  }

  if (tasks.length === 0) {
    return (
      <section className="rounded-lg border border-dashed p-6 text-center">
        <p className="text-sm text-gray-600">Nenhuma tarefa cadastrada.</p>

        <Link
          href="/tasks/new"
          className="mt-4 inline-block rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Criar primeira tarefa
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {feedback && (
        <div
          className={`rounded-md border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-green-300 bg-green-50 text-green-700"
              : "border-red-300 bg-red-50 text-red-700"
          }`}
        >
          {feedback.message}
        </div>
      )}

      {tasks.map((task) => {
        const isDeleting =
          deleteTaskMutation.isPending &&
          deleteTaskMutation.variables?.id === task.id; //desabilita apenas o botão da tarefa que está sendo removida.

        return (
          <article key={task.id} className="rounded-lg border p-4 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-lg font-semibold">{task.titulo}</h2>

                {task.descricao ? (
                  <p className="mt-2 text-sm text-gray-700">{task.descricao}</p>
                ) : (
                  <p className="mt-2 text-sm italic text-gray-500">
                    Sem descrição.
                  </p>
                )}

                <p className="mt-3 text-xs text-gray-500">
                  Criada em: {formatDate(task.dataCriacao)}
                </p>
              </div>

              <div className="flex shrink-0 gap-2">
                <Link
                  href={`/tasks/${task.id}/edit`}
                  className="rounded-md border px-3 py-2 text-sm"
                >
                  Editar
                </Link>

                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  disabled={isDeleting}
                  className="rounded-md bg-red-600 px-3 py-2 text-sm text-white disabled:opacity-50"
                >
                  {isDeleting ? "Removendo..." : "Excluir"}
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
