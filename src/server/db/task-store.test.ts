import {
  clearTaskStore,
  createTask,
  deleteTask,
  getTaskById,
  listTasks,
  updateTask,
} from "@/server/db/task-store";

describe("task-store", () => {
  beforeEach(() => {
    clearTaskStore();
  });

  it("deve criar e listar uma tarefa", () => {
    const task = createTask({
      titulo: "Estudar Next.js",
      descricao: "Revisar App Router",
    });

    const tasks = listTasks();

    expect(task.id).toBeDefined();
    expect(task.titulo).toBe("Estudar Next.js");
    expect(task.descricao).toBe("Revisar App Router");
    expect(typeof task.dataCriacao).toBe("number");

    expect(tasks).toHaveLength(1);
    expect(tasks[0].id).toBe(task.id);
  });

  it("deve buscar uma tarefa por id", () => {
    const created = createTask({
      titulo: "Aprender tRPC",
    });

    const found = getTaskById(created.id);

    expect(found).toBeDefined();
    expect(found?.id).toBe(created.id);
    expect(found?.titulo).toBe("Aprender tRPC");
  });

  it("deve atualizar uma tarefa existente", () => {
    const created = createTask({
      titulo: "Título antigo",
      descricao: "Descrição antiga",
    });

    const updated = updateTask({
      id: created.id,
      titulo: "Título novo",
      descricao: "Descrição nova",
    });

    expect(updated).not.toBeNull();
    expect(updated?.titulo).toBe("Título novo");
    expect(updated?.descricao).toBe("Descrição nova");
  });

  it("deve retornar null ao tentar atualizar tarefa inexistente", () => {
    const updated = updateTask({
      id: "id-inexistente",
      titulo: "Novo título",
      descricao: "Nova descrição",
    });

    expect(updated).toBeNull();
  });

  it("deve remover uma tarefa existente", () => {
    const created = createTask({
      titulo: "Tarefa para deletar",
    });

    const removed = deleteTask(created.id);
    const tasks = listTasks();

    expect(removed).not.toBeNull();
    expect(removed?.id).toBe(created.id);
    expect(tasks).toHaveLength(0);
  });

  it("deve retornar null ao tentar deletar tarefa inexistente", () => {
    const removed = deleteTask("id-inexistente");

    expect(removed).toBeNull();
  });
});
