"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { trpc } from "@/lib/trpc/client";

type TaskFormProps = {
  mode: "create" | "edit"; //permite eu reaproveitar o mesmo formulário para duas situações.
  taskId?: string;
  initialValues?: {
    titulo: string;
    descricao?: string;
  }; //"initialValues" na criação vem vazio, na edição, ele já recebe os dados da tarefa.
};

export function TaskForm({ mode, taskId, initialValues }: TaskFormProps) {
  const router = useRouter();
  const utils = trpc.useUtils();

  const [titulo, setTitulo] = useState(initialValues?.titulo ?? "");
  const [descricao, setDescricao] = useState(initialValues?.descricao ?? "");
  const [formError, setFormError] = useState<string | null>(null);

  const createTaskMutation = trpc.task.create.useMutation({
    // onSuccess: () => {
    onSuccess: async () => {
      await utils.task.listInfinite.reset({ limit: 5 });
      //volta para a listagem e força revalidação/renderização da página inicial
      router.push("/?success=created");
      router.refresh();
    },
    onError: (error) => {
      setFormError(error.message || "Erro ao criar tarefa.");
    },
  });

  const updateTaskMutation = trpc.task.update.useMutation({
    // onSuccess: () => {
    onSuccess: async () => {
      await utils.task.listInfinite.reset({ limit: 5 });
      router.push("/?success=updated");
      router.refresh();
    },
    onError: (error) => {
      setFormError(error.message || "Erro ao atualizar tarefa.");
    },
  });

  const isSubmitting =
    createTaskMutation.isPending || updateTaskMutation.isPending;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const tituloLimpo = titulo.trim();
    const descricaoLimpa = descricao.trim();

    if (!tituloLimpo) {
      setFormError("Título é obrigatório.");
      return;
    } //backend e frontend validam, assim cubro os dois lados

    if (mode === "create") {
      createTaskMutation.mutate({
        titulo: tituloLimpo,
        descricao: descricaoLimpa || undefined,
      });
      return;
    }

    if (!taskId) {
      setFormError("ID da tarefa não informado para edição.");
      return;
    }

    updateTaskMutation.mutate({
      id: taskId,
      titulo: tituloLimpo,
      descricao: descricaoLimpa || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border p-6">
      <div>
        <label htmlFor="titulo" className="mb-2 block text-sm font-medium">
          Título *
        </label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(event) => setTitulo(event.target.value)}
          placeholder="Digite o título da tarefa"
          className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2"
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label htmlFor="descricao" className="mb-2 block text-sm font-medium">
          Descrição
        </label>
        <textarea
          id="descricao"
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
          placeholder="Digite uma descrição opcional"
          rows={5}
          className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2"
          disabled={isSubmitting}
        />
      </div>

      {formError && (
        <div className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {formError}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {isSubmitting
            ? mode === "create"
              ? "Salvando..."
              : "Atualizando..."
            : mode === "create"
              ? "Criar tarefa"
              : "Atualizar tarefa"}
        </button>
      </div>
    </form>
  );
}
