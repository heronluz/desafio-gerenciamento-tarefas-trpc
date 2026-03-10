import { Task } from "@/types/task";

declare global {
  var taskStore: Task[] | undefined;
}

const tasks = globalThis.taskStore ?? []; //FOI NECESSÁRIO TRANFORMAR O ARRAY DE TASK EM UMA SINGLETON, POIS APRESENTOU INCONSISTENCIA NA FORMA ANTIGA

if (!globalThis.taskStore) {
  globalThis.taskStore = tasks;
}

export function listTasks() {
  return [...tasks];
}

/*=================== Adicionando a função paginada ============*/

export function listTasksPaginated({
  limit,
  cursor,
}: {
  limit: number;
  cursor?: number | null;
}) {
  const startIndex = cursor ?? 0;
  const endIndex = startIndex + limit;

  const items = tasks.slice(startIndex, endIndex);
  const nextCursor = endIndex < tasks.length ? endIndex : null;

  return {
    items,
    nextCursor,
  };
}

/*==============================================================*/

export function getTaskById(id: string) {
  return tasks.find((task) => task.id === id);
}

export function createTask(data: { titulo: string; descricao?: string }) {
  const newTask: Task = {
    id: crypto.randomUUID(),
    titulo: data.titulo,
    descricao: data.descricao,
    dataCriacao: Date.now(),
  };

  tasks.unshift(newTask); //ordena conforme a ultima task adicionada
  return newTask;
}

export function updateTask(data: {
  id: string;
  titulo: string;
  descricao?: string;
}) {
  const taskIndex = tasks.findIndex((task) => task.id === data.id);

  if (taskIndex === -1) {
    return null;
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    titulo: data.titulo,
    descricao: data.descricao,
  };

  return tasks[taskIndex];
}

export function deleteTask(id: string) {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return null;
  }

  const removedTask = tasks[taskIndex];
  tasks.splice(taskIndex, 1);

  return removedTask;
}

export function clearTaskStore() {
  //cada teste precisa começar vazio, dessa forma aqui um teste não interfere no outro
  tasks.length = 0;
}
