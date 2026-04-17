"use client";

import { type ReactNode } from "react";

interface PageShellProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function PageShell({
  title,
  subtitle,
  eyebrow,
  actions,
  children,
}: PageShellProps) {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden border-b border-neutral-100 bg-neutral-50/50">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-1/4 -top-1/4 h-1/2 w-1/2 rounded-full bg-gradient-to-br from-neutral-100/50 to-transparent blur-3xl" />
          <div className="absolute -bottom-1/4 -right-1/4 h-1/2 w-1/2 rounded-full bg-gradient-to-tl from-neutral-100/30 to-transparent blur-3xl" />
        </div>
        
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
            <div>
              {eyebrow && (
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium uppercase tracking-widest text-neutral-500 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
                  {eyebrow}
                </div>
              )}
              
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-5xl lg:text-6xl animate-[fadeInUp_0.6s_ease-out]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg animate-[fadeInUp_0.6s_ease-out_0.1s_both]">
                  {subtitle}
                </p>
              )}
            </div>
            
            {actions && (
              <div className="shrink-0 lg:self-end animate-[fadeInUp_0.6s_ease-out_0.2s_both]">
                {actions}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        {children}
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
