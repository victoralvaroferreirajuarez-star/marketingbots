import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="03 · Contacto"
      title="Hablemos de tu marca."
      subtitle="Cuéntanos qué quieres automatizar y te recomendamos el paquete o servicio exacto."
      actions={
        <Link
          href="/packages"
          className="inline-flex h-11 items-center justify-center border border-neutral-950 bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100"
        >
          Ver paquetes →
        </Link>
      }
    >
      <div className="grid border border-neutral-200 md:grid-cols-[1fr_1.3fr]">
        <div className="bg-neutral-50 p-8 lg:p-10">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            Canales
          </div>
          <div className="mt-5 text-2xl font-semibold tracking-tight">
            Respuesta rápida
          </div>
          <p className="mt-3 text-sm leading-6 text-neutral-600">
            Este formulario se conectará al flujo de compra en la fase de
            checkout. Por ahora usa estos canales.
          </p>

          <div className="mt-8 space-y-5">
            {[
              { k: "Email", v: "soporte@kynto.local" },
              { k: "Horario", v: "Lun–Dom · 24/7" },
              { k: "Respuesta", v: "Normalmente en minutos" },
            ].map((x) => (
              <div
                key={x.k}
                className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5 last:border-b-0"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  {x.k}
                </div>
                <div className="text-sm font-semibold text-neutral-950">
                  {x.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-neutral-200 bg-white p-8 md:border-l md:border-t-0 lg:p-10">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            Mensaje
          </div>
          <div className="mt-5 text-2xl font-semibold tracking-tight">
            Cuéntanos tu proyecto
          </div>

          <form className="mt-8 space-y-4">
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Email
              </label>
              <input
                className="mt-2 h-12 w-full border border-neutral-300 bg-white px-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                placeholder="tu@email.com"
                type="email"
                name="email"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Tema
              </label>
              <input
                className="mt-2 h-12 w-full border border-neutral-300 bg-white px-4 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                placeholder="Paquete Pro, crecimiento en TikTok…"
                type="text"
                name="subject"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Mensaje
              </label>
              <textarea
                className="mt-2 min-h-36 w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none"
                placeholder="¿Qué necesitas automatizar? ¿Qué objetivo buscas?"
                name="message"
              />
            </div>
            <button
              type="button"
              className="inline-flex h-12 w-full items-center justify-center bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Enviar mensaje →
            </button>
            <p className="text-xs text-neutral-500">
              Este envío aún no está conectado. Lo activamos cuando integremos
              checkout y pedidos.
            </p>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
