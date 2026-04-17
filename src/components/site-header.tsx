"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CurrencySwitch } from "@/components/currency-switch";

const nav = [
  { href: "/services", label: "Servicios" },
  { href: "/packages", label: "Paquetes" },
  { href: "/pricing", label: "Precios" },
  { href: "/contact", label: "Contacto" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg">
              <Image src="/logo.png" alt="Kynto" fill className="object-cover" />
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300
                    ${isActive
                      ? "text-neutral-950 bg-neutral-100"
                      : "text-neutral-500 hover:text-neutral-950 hover:bg-neutral-50"
                    }
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <CurrencySwitch />
            <Link
              href="/packages"
              className="group hidden h-10 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex"
            >
              Comenzar
            </Link>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-500 hover:text-neutral-950 hover:bg-neutral-100 rounded-lg transition-all duration-200"
              aria-label="Menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-100 py-4 animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`
                      px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200
                      ${isActive
                        ? "text-neutral-950 bg-neutral-100"
                        : "text-neutral-600 hover:text-neutral-950 hover:bg-neutral-50"
                      }
                    `}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-4 pt-4 border-t border-neutral-100">
                <Link
                  href="/packages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-11 w-full items-center justify-center rounded-lg bg-neutral-950 text-sm font-semibold text-white transition-all duration-200 hover:bg-neutral-800 active:bg-neutral-900"
                >
                  Comenzar
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
