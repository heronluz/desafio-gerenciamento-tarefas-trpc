//Esse provider deixa disponíveis, para todos os "client components": hooks do tRPC, cache do React Query e mutations e queries

"use client";

import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { makeQueryClient, makeTrpcClient, trpc } from "@/lib/trpc/client";

type Props = {
  children: React.ReactNode;
};

export function TRPCProvider({ children }: Props) {
  const [queryClient] = useState(() => makeQueryClient());
  const [trpcClient] = useState(() => makeTrpcClient());

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}
