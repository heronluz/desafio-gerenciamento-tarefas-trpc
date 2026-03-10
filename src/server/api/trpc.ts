import { initTRPC } from "@trpc/server";
import superjson from "superjson";

const t = initTRPC.create({
  transformer: superjson, //serialização melhor entre backend e frontend.
});

export const createTRPCRouter = t.router; //Atalho para criar routers
export const publicProcedure = t.procedure; //Atalho para criar procedures
export const createCallerFactory = t.createCallerFactory; //Permite chamar o router diretamente no server ao em vez de fazer fetch HTTP do próprio servidor para ele mesmo
