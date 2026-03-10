import { TRPCError } from "@trpc/server";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import {
  createTaskSchema,
  deleteTaskSchema,
  getTaskByIdSchema,
  updateTaskSchema,
  listInfiniteTasksSchema, //schema importado para o infiniteScroll
} from "@/schemas/task";
import {
  createTask,
  deleteTask,
  getTaskById,
  listTasks,
  listTasksPaginated, //função importada para o infiniteScroll
  updateTask,
} from "@/server/db/task-store";

export const taskRouter = createTRPCRouter({
  list: publicProcedure.query(() => {
    return listTasks();
  }),

  listInfinite: publicProcedure
    .input(listInfiniteTasksSchema)
    .query(({ input }) => {
      return listTasksPaginated({
        limit: input.limit,
        cursor: input.cursor,
      });
    }),

  byId: publicProcedure.input(getTaskByIdSchema).query(({ input }) => {
    const task = getTaskById(input.id);

    if (!task) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Tarefa não encontrada.",
      });
    }

    return task;
  }),

  create: publicProcedure.input(createTaskSchema).mutation(({ input }) => {
    return createTask(input);
  }),

  update: publicProcedure.input(updateTaskSchema).mutation(({ input }) => {
    const updatedTask = updateTask(input);

    if (!updatedTask) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Não foi possível atualizar: tarefa não encontrada.",
      });
    }

    return updatedTask;
  }),

  delete: publicProcedure.input(deleteTaskSchema).mutation(({ input }) => {
    const removedTask = deleteTask(input.id);

    if (!removedTask) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Não foi possível remover: tarefa não encontrada.",
      });
    }

    return removedTask;
  }),
});
