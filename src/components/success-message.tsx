"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function SuccessMessage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const success = searchParams.get("success");

  useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
      router.replace("/", { scroll: false });
    }, 2500);

    return () => clearTimeout(timer);
  }, [success, router]);

  if (!success) return null;

  let message = "";

  if (success === "created") {
    message = "Tarefa criada com sucesso.";
  }

  if (success === "updated") {
    message = "Tarefa atualizada com sucesso.";
  }

  return (
    <div className="mb-4 rounded-md border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
      {message}
    </div>
  );
}
