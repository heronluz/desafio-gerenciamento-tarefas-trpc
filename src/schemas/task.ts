import { z } from "zod";

export const createTaskSchema = z.object({
  titulo: z.string().trim().min(1, "Título é obrigatório"),
  descricao: z.string().trim().optional(),
});

export const updateTaskSchema = z.object({
  id: z.string().min(1, "ID é obrigatório"),
  titulo: z.string().trim().min(1, "Título é obrigatório"),
  descricao: z.string().trim().optional(),
});

export const deleteTaskSchema = z.object({
  id: z.string().min(1, "ID é obrigatório"),
});

export const getTaskByIdSchema = z.object({
  id: z.string().min(1, "ID é obrigatório"),
});

export const listInfiniteTasksSchema = z.object({
  limit: z.number().min(1).max(20).default(5),
  cursor: z.number().nullish(),
  //metodo incrementar para o infiniteScroll
});

//Validei nos schemas para que o backend seja a autoridade final, o frontend não apresente falha e o schema fica reutilizável.
