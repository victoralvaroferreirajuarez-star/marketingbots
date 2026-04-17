"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useCurrency } from "@/components/currency-switch";
import { applyMargin, formatServicePrice } from "@/lib/pricing";

function formatRange(min?: string | number, max?: string | number) {
  const a = min === undefined ? "—" : Number(min).toLocaleString();
  const b = max === undefined ? "—" : Number(max).toLocaleString();
  return `${a}–${b}`;
}

interface ServiceItem {
  service: number;
  name: string;
  category?: string;
  rate?: number | string;
  min?: number | string;
  max?: number | string;
  type?: string;
  refill?: boolean;
}

interface ServicesGridProps {
  initialServices?: ServiceItem[];
  initialError?: string;
}

const CATEGORY_TABS = [
  { key: "all", label: "Todos" },
  { key: "Likes", label: "Likes", icon: "heart" },
  { key: "Followers", label: "Seguidores", icon: "users" },
  { key: "Views", label: "Vistas", icon: "eye" },
  { key: "Comments", label: "Comentarios", icon: "message" },
  { key: "Package", label: "Paquetes", icon: "box" },
];

const ICONS: Record<string, React.ReactNode> = {
  heart: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  users: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  eye: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  message: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  box: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
};

const SORT_OPTIONS = [
  { key: "price_asc", label: "Precio: menor a mayor" },
  { key: "price_desc", label: "Precio: mayor a menor" },
  { key: "name_asc", label: "Nombre: A-Z" },
  { key: "name_desc", label: "Nombre: Z-A" },
];

function getServiceType(service: ServiceItem): string {
  const name = service.name.toLowerCase();
  const category = (service.category || "").toLowerCase();
  const combined = `${name} ${category}`;
  
  if (combined.includes("like")) return "likes";
  if (combined.includes("comment") || combined.includes("emoji") || combined.includes("share")) return "comments";
  if (combined.includes("view") || combined.includes("watch") || combined.includes("igtv")) return "views";
  if (combined.includes("follow") || combined.includes("subscriber")) return "followers";
  if (combined.includes("package") || combined.includes("bundle")) return "packages";
  return service.category?.toLowerCase() || "other";
}

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const { currency } = useCurrency();
  const currencyCode = currency as "usd" | "pen" | "eur";
  const rateNum = typeof service.rate === "number" ? service.rate : parseFloat(String(service.rate).replace(",", ".")) || 0;
  const priceWithMargin = applyMargin(rateNum);
  
  return (
    <div
      className="group rounded-2xl border border-neutral-200 bg-white p-5 transition-all duration-300 hover:border-neutral-300 hover:shadow-lg hover:-translate-y-0.5"
      style={{ animationDelay: `${index * 30}ms` }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-neutral-400">
            #{service.service} · {service.category || "General"}
          </div>
          <h3 className="truncate text-sm font-semibold text-neutral-950 leading-tight">
            {service.name}
          </h3>
        </div>
        <div className="shrink-0 rounded-xl bg-neutral-950 px-3 py-1.5 text-sm font-semibold text-white">
          {formatServicePrice(service.rate, currencyCode)}/1k
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="rounded-lg border border-neutral-100 bg-neutral-50 p-3">
          <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">
            Rango
          </div>
          <div className="mt-0.5 text-xs font-semibold text-neutral-700">
            {formatRange(service.min, service.max)}
          </div>
        </div>
        <div className="rounded-lg border border-neutral-100 bg-neutral-50 p-3">
          <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">
            Tipo
          </div>
          <div className="mt-0.5 text-xs font-semibold text-neutral-700 capitalize">
            {service.type || getServiceType(service)}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-neutral-100 bg-neutral-50 p-3">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${service.refill ? "bg-green-500" : "bg-neutral-300"}`} />
          <span className="text-xs font-medium text-neutral-500">
            {service.refill ? "Refill ✓" : "Sin refill"}
          </span>
        </div>
        <Link
          href={`/checkout?offerType=service&serviceId=${encodeURIComponent(String(service.service))}`}
          className="inline-flex h-8 items-center justify-center rounded-lg bg-neutral-950 px-3 text-xs font-semibold text-white transition-all duration-200 hover:bg-neutral-800 active:scale-95"
        >
          Comprar →
        </Link>
      </div>
    </div>
  );
}

export function ServicesGrid({ initialServices = [], initialError }: ServicesGridProps) {
  const [services] = useState<ServiceItem[]>(initialServices);
  const [error] = useState<string | null>(initialError ?? null);
  const [loading] = useState(initialServices.length === 0 && !initialError);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("price_asc");

  const filteredAndSorted = useMemo(() => {
    let filtered = services;
    
    if (activeCategory !== "all") {
      filtered = services.filter(s => {
        const type = getServiceType(s);
        return type === activeCategory.toLowerCase() || 
               s.category?.toLowerCase().includes(activeCategory.toLowerCase());
      });
    }

    const sorted = [...filtered].sort((a, b) => {
      const aRate = typeof a.rate === "number" ? a.rate : parseFloat(String(a.rate).replace(",", ".")) || 0;
      const bRate = typeof b.rate === "number" ? b.rate : parseFloat(String(b.rate).replace(",", ".")) || 0;
      
      switch (sortBy) {
        case "price_asc":
          return aRate - bRate;
        case "price_desc":
          return bRate - aRate;
        case "name_asc":
          return a.name.localeCompare(b.name);
        case "name_desc":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });
    
    return sorted;
  }, [services, activeCategory, sortBy]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 rounded-full border-2 border-neutral-200 border-t-neutral-950 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-600">
          Error de conexión
        </div>
        <div className="text-xl font-semibold text-neutral-950">
          No se pudo cargar Peakerr
        </div>
        <p className="mt-3 text-sm text-neutral-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                activeCategory === tab.key
                  ? "bg-neutral-950 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {tab.icon && (
                <span className={activeCategory === tab.key ? "text-white" : "text-neutral-400"}>
                  {ICONS[tab.icon]}
                </span>
              )}
              {tab.label}
            </button>
          ))}
        </div>
        
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-100"
        >
          {SORT_OPTIONS.map(opt => (
            <option key={opt.key} value={opt.key}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
        <p className="text-xs text-neutral-500">
          Mostrando <strong className="text-neutral-700">{filteredAndSorted.length}</strong> servicios
          {activeCategory !== "all" && ` · ${activeCategory}`}
          · Ordenado por {SORT_OPTIONS.find(o => o.key === sortBy)?.label.toLowerCase()}
        </p>
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-12 text-center">
          <div className="text-neutral-400 mb-2">
            <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-neutral-500 font-medium">No hay servicios en esta categoría</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSorted.map((s, i) => (
            <ServiceCard key={s.service} service={s} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}