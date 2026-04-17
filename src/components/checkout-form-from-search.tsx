"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CheckoutForm } from "@/components/checkout-form";

function Inner() {
  const sp = useSearchParams();
  const initial = useMemo(() => {
    const offerType = sp.get("offerType") as "bundle" | "service" | null;
    const provider = sp.get("provider") as "paypal" | "crypto" | null;
    return {
      offerType: offerType ?? undefined,
      bundleId: sp.get("bundleId") ?? undefined,
      serviceId: sp.get("serviceId") ?? undefined,
      quantity: sp.get("quantity") ?? undefined,
      link: sp.get("link") ?? undefined,
      email: sp.get("email") ?? undefined,
      provider: provider ?? undefined,
    };
  }, [sp]);

  return <CheckoutForm initial={initial} />;
}

export function CheckoutFormFromSearch() {
  return (
    <Suspense
      fallback={
        <div className="border border-neutral-200 bg-white p-10 text-sm text-neutral-600">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            Cargando
          </div>
          <div className="mt-3 text-xl font-semibold text-neutral-950">
            Preparando checkout…
          </div>
        </div>
      }
    >
      <Inner />
    </Suspense>
  );
}

