"use client";

import { useEffect, useState } from "react";

type OrderStatus = "pending" | "in_progress" | "completed" | "partial" | "canceled" | "refunded" | string;

export function OrderStatusCard({
  peakerrOrderId,
  internalStatus,
}: {
  peakerrOrderId: number | null;
  internalStatus: string;
}) {
  const [status, setStatus] = useState<OrderStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!peakerrOrderId) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const poll = async () => {
      try {
        setError(null);
        const res = await fetch(`/api/peakerr/status?id=${peakerrOrderId}`, {
          method: "GET",
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error ?? "Status error");
        if (!cancelled) setStatus(json.status as OrderStatus);
      } catch (e) {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Error status");
      } finally {
        if (!cancelled) timer = setTimeout(poll, 5000);
      }
    };

    poll();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [peakerrOrderId]);

  return (
    <div className="bg-neutral-50 p-8 lg:p-10">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          02 · Estado
        </div>
        {peakerrOrderId ? (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
            Poll #{peakerrOrderId}
          </div>
        ) : (
          <div className="text-xs text-neutral-500">Sin ID de Peakerr</div>
        )}
      </div>

      <div className="mt-6">
        <div className="mb-2 text-sm font-medium text-neutral-500">
          Estado del pedido
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          {error ? (
            <div className="text-sm text-red-600">{error}</div>
          ) : status ? (
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
                  status === "completed"
                    ? "bg-green-100 text-green-700"
                    : status === "pending" || status === "in_progress"
                      ? "bg-yellow-100 text-yellow-700"
                      : status === "partial"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-neutral-100 text-neutral-700"
                }`}
              >
                {status === "pending" && "⏳ Pendiente"}
                {status === "in_progress" && "⚙️ En proceso"}
                {status === "completed" && "✅ Completado"}
                {status === "partial" && "⚠️ Parcial"}
                {status === "canceled" && "❌ Cancelado"}
                {status === "refunded" && "💸 Reembolsado"}
                {!["pending", "in_progress", "completed", "partial", "canceled", "refunded"].includes(status) && status}
              </span>
              <span className="text-xs text-neutral-400">#{peakerrOrderId ?? internalStatus}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full border-2 border-neutral-200 border-t-neutral-500 animate-spin" />
              <span className="text-sm text-neutral-500">Consultando estado...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
