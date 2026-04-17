"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { BUNDLES } from "@/lib/bundles";
import { useCurrency } from "@/components/currency-switch";

type Prices = { usd: number; pen: number; eur: number };
type Currency = "usd" | "pen" | "eur";

function BundlePrice({ prices, featured = false, currency }: { prices: Prices; featured?: boolean; currency: Currency }) {
  const amount = prices[currency];
  const symbols: Record<Currency, string> = {
    usd: "$",
    pen: "S/",
    eur: "€",
  };
  const labels: Record<Currency, string> = {
    usd: "USD",
    pen: "PEN",
    eur: "EUR",
  };

  return (
    <div className="mt-4 flex items-baseline gap-2">
      <span className={`text-3xl font-semibold tracking-tight ${featured ? "text-white" : "text-neutral-950"}`}>
        {symbols[currency]}{amount}
      </span>
      <span className={`text-lg ${featured ? "text-neutral-300" : "text-neutral-400"}`}>{labels[currency]}</span>
    </div>
  );
}

interface BundleCardProps {
  bundle: (typeof BUNDLES)[number];
  index: number;
}

function BundleCard({ bundle, index }: BundleCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { currency: currencyKey } = useCurrency();
  const currency = currencyKey as Currency;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 75);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  const { featured, name, tag, blurb, prices, bullets } = bundle;

  return (
    <div
      ref={ref}
      className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-500 ease-out ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0"
      } ${
        featured
          ? "border-neutral-950 bg-neutral-950 text-white shadow-xl"
          : "border-neutral-200 bg-white hover:border-neutral-300 hover:shadow-xl hover:-translate-y-1"
      }`}
    >
      {tag && (
        <span className="mb-3 inline-flex w-fit rounded-full bg-red-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
          {tag}
        </span>
      )}

      <h2 className="text-xl font-semibold tracking-tight">
        {name}
      </h2>
      <p className={`mt-2 text-sm ${featured ? "text-neutral-300" : "text-neutral-600"}`}>
        {blurb}
      </p>

      <BundlePrice prices={prices} featured={featured} currency={currency} />

      <ul className="mt-6 flex-1 space-y-3 text-sm">
        {bullets.map((x) => (
          <li key={x} className="flex items-start gap-2.5">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className={featured ? "text-neutral-200" : "text-neutral-600"}>
              {x}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href={`/checkout?offerType=bundle&bundleId=${encodeURIComponent(bundle.id)}`}
        className={`group/btn mt-6 flex h-12 w-full items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 ${
          featured
            ? "bg-white text-neutral-950 hover:bg-neutral-100 hover:shadow-lg"
            : "bg-neutral-950 text-white hover:bg-neutral-800 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
        }`}
      >
        Elegir {name}
        <svg className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Link>
    </div>
  );
}

export default function PackagesPage() {
  return (
    <PageShell
      eyebrow="Planes"
      title="Planes que caben en tu presupuesto."
      subtitle="Precios agresivos pensados para LATAM y Europa."
      actions={
        <Link
          href="/pricing"
          className="group inline-flex h-11 items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 text-sm font-semibold text-neutral-950 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:bg-neutral-50 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
        >
          Comparar precios
          <svg className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      }
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BUNDLES.map((bundle, i) => (
          <BundleCard key={bundle.id} bundle={bundle} index={i} />
        ))}
      </div>
    </PageShell>
  );
}