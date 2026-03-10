//Essa pagina é um server component pois não uso "use client", é "async" e busca dados no servidor.

import Link from "next/link";
import { createCaller } from "@/server/api/root";
//import { TaskList } from "@/components/task-list";
import { TaskListInfinite } from "@/components/task-list-infinite";
import { SuccessMessage } from "@/components/success-message";

type HomePageProps = {
  searchParams: Promise<{
    success?: string;
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const { success } = await searchParams;

  const caller = createCaller({});
  //const tasks = await caller.task.list();
  const initialPage = await caller.task.listInfinite({
    limit: 5,
    cursor: 0,
  });

  return (
    <main className="mx-auto max-w-3xl p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tarefas</h1>
        </div>

        <Link
          href="/tasks/new"
          className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Nova tarefa
        </Link>
      </div>

      <SuccessMessage />

      {/* <TaskList initialTasks={tasks} /> */}
      {/* Lista de tarefas carregada no servidor. */}
      <TaskListInfinite initialPage={initialPage} />
    </main>
  );
}
