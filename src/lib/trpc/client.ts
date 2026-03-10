//Cliente tRPC do browser

"use client";

import { QueryClient } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { createTRPCReact } from "@trpc/react-query";
import superjson from "superjson";
import type { AppRouter } from "@/server/api/root";

export const trpc = createTRPCReact<AppRouter>(); //Cria os hooks tipados do tRPC para o meu frontend.

export function makeQueryClient() {
  //Cria a instância do React Query
  return new QueryClient();
}

export function getBaseUrl() {
  if (typeof window !== "undefined") {
    return "";
  }

  return "http://localhost:3000";
}

export function makeTrpcClient() {
  return trpc.createClient({
    links: [
      httpBatchLink({
        url: `${getBaseUrl()}/api/trpc`, //Esse link envia chamadas HTTP para meu endpoint /api/trpc
        transformer: superjson,
      }),
    ],
  });
}
