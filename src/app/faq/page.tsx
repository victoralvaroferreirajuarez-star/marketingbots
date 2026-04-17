import Link from "next/link";
import { PageShell } from "@/components/page-shell";

const faqs = [
  {
    q: "¿Qué compro exactamente?",
    a: "Puedes comprar paquetes (recomendado) o servicios individuales. En ambos casos, el pedido se crea automáticamente tras el pago confirmado.",
  },
  {
    q: "¿Cuánto tarda la entrega?",
    a: "Depende del servicio y del volumen. Normalmente se inicia en minutos. Tendrás una pantalla de confirmación con estado y tracking.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Tarjeta (principal) vía PayPal Checkout, PayPal y cripto (checkout externo).",
  },
  {
    q: "¿Puedo pedir refill o garantías?",
    a: "Algunos servicios lo permiten. Cuando carguemos el catálogo real, mostraremos si incluye refill/cancel y los límites.",
  },
] as const;

export default function FaqPage() {
  return (
    <PageShell
      eyebrow="04 · Preguntas"
      title="Preguntas frecuentes."
      subtitle="Respuestas rápidas para comprar con confianza."
      actions={
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800"
        >
          Contactar →
        </Link>
      }
    >
      <div className="grid border border-neutral-200 md:grid-cols-2">
        {faqs.map((f, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          return (
            <div
              key={f.q}
              className={[
                "bg-white p-8 lg:p-10",
                col === 0 ? "md:border-r md:border-neutral-200" : "",
                row > 0 ? "border-t border-neutral-200" : "",
                col === 1 && row === 0 ? "border-t border-neutral-200 md:border-t-0" : "",
              ].join(" ")}
            >
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                <span className="font-mono text-neutral-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="inline-block h-px w-8 bg-neutral-300" />
                Pregunta
              </div>
              <div className="mt-5 text-xl font-semibold tracking-tight md:text-2xl">
                {f.q}
              </div>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{f.a}</p>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
