"use client";

import { useCallback, useSyncExternalStore, useState } from "react";

const currencies = [
  { code: "usd", label: "USD", symbol: "$" },
  { code: "pen", label: "PEN", symbol: "S/" },
  { code: "eur", label: "EUR", symbol: "€" },
] as const;

type Currency = (typeof currencies)[number]["code"];

const STORAGE_KEY = "mb-currency";

function getCurrency(): Currency {
  if (typeof window === "undefined") return "usd";
  return (localStorage.getItem(STORAGE_KEY) as Currency) || "usd";
}

function subscribe(callback: () => void) {
  window.addEventListener("currency-change", callback);
  return () => window.removeEventListener("currency-change", callback);
}

export function CurrencySwitch() {
  const currency = useSyncExternalStore(subscribe, getCurrency, () => "usd");
  const [isOpen, setIsOpen] = useState(false);

  const cycle = useCallback((code: Currency) => {
    localStorage.setItem(STORAGE_KEY, code);
    document.documentElement.setAttribute("data-currency", code);
    window.dispatchEvent(new Event("currency-change"));
    setIsOpen(false);
  }, []);

  const currencyInfo = currencies.find((c) => c.code === currency)!;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 transition-all duration-200 hover:border-neutral-300 hover:text-neutral-950"
      >
        <span className="text-neutral-950">{currencyInfo.symbol}</span>
        <span className="text-neutral-400">{currencyInfo.code.toUpperCase()}</span>
        <svg className="ml-1 h-3 w-3 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-24 rounded-xl border border-neutral-200 bg-white py-1 shadow-lg">
            {currencies.map((c) => (
              <button
                key={c.code}
                onClick={() => cycle(c.code)}
                className={`flex w-full items-center gap-2 px-3 py-2 text-xs transition-colors hover:bg-neutral-50 ${
                  currency === c.code ? "bg-neutral-100 font-semibold text-neutral-950" : "text-neutral-600"
                }`}
              >
                <span className="text-neutral-950">{c.symbol}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function useCurrency() {
  const currency = useSyncExternalStore(subscribe, getCurrency, () => "usd");

  const currencyInfo = currencies.find((c) => c.code === currency)!;

  return { currency, ...currencyInfo };
}