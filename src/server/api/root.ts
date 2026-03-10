//Router principal
//juntando todos os routers do projeto

import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { taskRouter } from "@/server/api/routers/task";

export const appRouter = createTRPCRouter({
  task: taskRouter,
});

export const createCaller = createCallerFactory(appRouter); //Permite eu fazer SSR de forma limpa.
export type AppRouter = typeof appRouter;
