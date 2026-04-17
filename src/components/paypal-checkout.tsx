"use client";

import { useEffect, useMemo, useState } from "react";

declare global {
  interface Window {
    paypal?: {
      Buttons: (opts: {
        createOrder: () => Promise<string>;
        onApprove: (data: { orderID: string }) => Promise<void>;
        onError?: (err: unknown) => void;
      }) => { render: (selector: string | HTMLElement) => void };
    };
  }
}

function loadPayPalScript(clientId: string) {
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-mb-paypal="1"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve());
      if ((window as unknown as { paypal?: unknown }).paypal) resolve();
      return;
    }

    const script = document.createElement("script");
    script.dataset.mbPaypal = "1";
    script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=USD&intent=capture`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("PayPal SDK failed to load"));
    document.head.appendChild(script);
  });
}

export function PayPalCheckout({
  amountUsd,
  referenceId,
}: {
  amountUsd: string;
  referenceId: string;
}) {
  const [status, setStatus] = useState<string>("idle");
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const clientId = useMemo(
    () => process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ?? "",
    [],
  );

  useEffect(() => {
    if (!clientId) return;
    let cancelled = false;

    (async () => {
      try {
        setStatus("loading_sdk");
        await loadPayPalScript(clientId);
        if (cancelled) return;

        if (!window.paypal?.Buttons) {
          throw new Error("PayPal Buttons no disponible");
        }

        setStatus("ready");
        const container = document.getElementById("paypal-buttons");
        if (!container) return;
        container.innerHTML = "";

        window.paypal
          .Buttons({
            createOrder: async () => {
              setError(null);
              setStatus("creating_order");
              const res = await fetch("/api/paypal/create-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amountUsd, referenceId }),
              });
              const json = (await res.json()) as
                | { id: string; approveUrl?: string | null }
                | { error: string };
              if (!res.ok || "error" in json) {
                throw new Error("error" in json ? json.error : "Error PayPal");
              }
              setLastOrderId(json.id);
              return json.id;
            },
            onApprove: async (data) => {
              setError(null);
              setStatus("capturing");
              const res = await fetch("/api/paypal/capture", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId: data.orderID, referenceId }),
              });
              const json = (await res.json()) as
                | { id: string; status: string; peakerrOrderId?: number; internalOrderId?: string }
                | { error: string };
              if (!res.ok || "error" in json) {
                throw new Error("error" in json ? json.error : "Error capture");
              }
              setStatus(`paid:${json.status}`);
            },
            onError: (err) => {
              setStatus("error");
              setError(err instanceof Error ? err.message : "Error PayPal");
            },
          })
          .render(container);
      } catch (e) {
        setStatus("error");
        setError(e instanceof Error ? e.message : "Error PayPal");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [amountUsd, referenceId, clientId]);

  if (!clientId) {
    return (
      <div className="border border-neutral-300 bg-neutral-50 p-5 text-sm text-neutral-700">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff3b30]">
          <span className="inline-block h-2 w-2 bg-[#ff3b30]" />
          Configuración requerida
        </div>
        <div className="mt-3">
          Falta{" "}
          <code className="border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-xs text-neutral-900">
            NEXT_PUBLIC_PAYPAL_CLIENT_ID
          </code>{" "}
          en{" "}
          <code className="border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-xs text-neutral-900">
            .env.local
          </code>
          .
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="border border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Checkout · PayPal / Tarjeta
          </div>
          <div className="font-mono text-xs font-semibold text-neutral-950">
            {amountUsd} USD
          </div>
        </div>
        <div className="p-5">
          <div id="paypal-buttons" />
          <div className="mt-4 border-t border-neutral-200 pt-4 text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            Estado:{" "}
            <span className="font-semibold text-neutral-950">{status}</span>
            {lastOrderId ? (
              <>
                {" · "}Orden:{" "}
                <span className="font-mono font-semibold text-neutral-950">
                  {lastOrderId}
                </span>
              </>
            ) : null}
          </div>
        </div>
      </div>
      {error ? (
        <div className="border border-[#ff3b30] bg-[#ff3b30]/5 p-4 text-sm text-[#ff3b30]">
          {error}
        </div>
      ) : null}
    </div>
  );
}

