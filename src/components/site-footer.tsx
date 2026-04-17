import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/services", label: "Servicios" },
  { href: "/packages", label: "Paquetes" },
  { href: "/pricing", label: "Precios" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contactar" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg">
                <Image src="/logo.png" alt="Kynto" fill className="object-cover" />
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-neutral-950">
                Kynto
              </span>
            </div>
            <p className="max-w-md text-sm leading-6 text-neutral-500">
              Estrategia, contenido y automatización para marcas que quieren
              crecer en redes sociales.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-neutral-500 transition hover:text-neutral-950"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} Kynto. Todos los derechos
            reservados.
          </div>
          <div className="uppercase tracking-[0.18em]">
            Hecho para marcas que crecen
          </div>
        </div>
      </div>
    </footer>
  );
}
