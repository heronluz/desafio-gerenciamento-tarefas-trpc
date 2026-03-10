// novo componente criado para o infiniteScroll

"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { formatDate } from "@/lib/formatters";
import type { Task } from "@/types/task";

type InitialPage = {
  items: Task[];
  nextCursor: number | null;
};

type TaskListInfiniteProps = {
  initialPage: InitialPage;
};

export function TaskListInfinite({ initialPage }: TaskListInfiniteProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const utils = trpc.useUtils();

  const infiniteQuery = trpc.task.listInfinite.useInfiniteQuery(
    { limit: 5 },
    {
      initialCursor: 0,
      getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
      initialData: {
        pages: [initialPage],
        pageParams: [0],
      },
    },
  );

  const deleteTaskMutation = trpc.task.delete.useMutation({
    onSuccess: async () => {
      setFeedback({
        type: "success",
        message: "Tarefa removida com sucesso.",
      });

      await utils.task.listInfinite.invalidate();
    },
    onError: (error) => {
      setFeedback({
        type: "error",
        message: error.message || "Erro ao remover tarefa.",
      });
    },
  });

  useEffect(() => {
    if (!feedback) return;

    const timer = setTimeout(() => {
      setFeedback(null);
    }, 2500);

    return () => clearTimeout(timer);
  }, [feedback]);

  const tasks = useMemo(() => {
    return infiniteQuery.data?.pages.flatMap((page) => page.items) ?? [];
  }, [infiniteQuery.data]);

  useEffect(() => {
    const loadMoreElement = loadMoreRef.current;
    const scrollContainer = scrollContainerRef.current;

    if (!loadMoreElement || !scrollContainer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (
          entry.isIntersecting &&
          infiniteQuery.hasNextPage &&
          !infiniteQuery.isFetchingNextPage
        ) {
          infiniteQuery.fetchNextPage();
        }
      },
      {
        root: scrollContainer,
        threshold: 0.2,
      },
    );

    observer.observe(loadMoreElement);

    return () => observer.disconnect();
  }, [
    infiniteQuery.hasNextPage,
    infiniteQuery.isFetchingNextPage,
    infiniteQuery.fetchNextPage,
  ]);

  if (infiniteQuery.isLoading) {
    return (
      <section className="rounded-lg border p-6 text-center">
        <p className="text-sm text-gray-600">Carregando tarefas...</p>
      </section>
    );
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

      <div
        ref={scrollContainerRef}
        className="max-h-[70vh] space-y-4 overflow-y-auto pr-2"
      >
        {tasks.map((task) => {
          const isDeleting =
            deleteTaskMutation.isPending &&
            deleteTaskMutation.variables?.id === task.id;

          return (
            <article key={task.id} className="rounded-lg border p-4 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{task.titulo}</h2>

                  {task.descricao ? (
                    <p className="mt-2 text-sm text-gray-700">
                      {task.descricao}
                    </p>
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
                    onClick={() => {
                      const confirmed = window.confirm(
                        "Deseja realmente excluir esta tarefa?",
                      );

                      if (!confirmed) return;
                      setFeedback(null);
                      deleteTaskMutation.mutate({ id: task.id });
                    }}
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

        <div
          ref={loadMoreRef}
          className="py-4 text-center text-sm text-gray-500"
        >
          {infiniteQuery.isFetchingNextPage
            ? "Carregando mais tarefas..."
            : infiniteQuery.hasNextPage
              ? "Role para carregar mais"
              : "Você chegou ao fim"}
        </div>
      </div>
    </section>
  );
}
