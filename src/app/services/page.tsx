import { PageShell } from "@/components/page-shell";
import { PeakerrClient, type PeakerrService } from "@/lib/peakerr";
import { ServicesGrid } from "@/components/services-grid";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getServices(): Promise<{ services: PeakerrService[]; error?: string }> {
  const apiKey = process.env.PEAKERR_API_KEY;
  
  if (!apiKey) {
    return { services: [], error: "Missing env: PEAKERR_API_KEY" };
  }

  try {
    const client = new PeakerrClient({ apiKey });
    const services = await client.listServices();
    return { services: services.slice(0, 150) };
  } catch (e) {
    return { services: [], error: e instanceof Error ? e.message : "Unknown error" };
  }
}

export default async function ServicesPage() {
  const { services, error } = await getServices();

  return (
    <PageShell
      eyebrow="Servicios"
      title="Catálogo de servicios."
      subtitle="Explora servicios individuales para ajustar tu estrategia de crecimiento. Precios y disponibilidad en tiempo real desde Peakerr."
      actions={
        <Link
          href="/packages"
          className="group inline-flex h-11 items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 text-sm font-semibold text-neutral-950 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:bg-neutral-50 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
        >
          Ver paquetes
          <svg
            className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      }
    >
      <ServicesGrid 
        initialServices={services} 
        initialError={error}
      />
    </PageShell>
  );
}
