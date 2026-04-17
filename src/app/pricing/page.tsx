import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { PayPalCheckout } from "@/components/paypal-checkout";

export default function PricingPage() {
  return (
    <PageShell
      eyebrow="Precios"
      title="Transparente. Sin sorpresas."
      subtitle="Desde $1 USD. Tarjeta, PayPal o cripto."
      actions={
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800"
        >
          Hablar con nosotros →
        </Link>
      }
    >
      <div className="grid md:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 bg-white p-8">
          <div className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Opción A
          </div>
          <div className="mt-4 text-2xl font-semibold tracking-tight">
            Paquetes
          </div>
          <p className="mt-3 text-sm text-neutral-600">
            Recomendado para empezar rápido. Incluye mapeos optimizados de
            servicios y cantidades.
          </p>

          <div className="mt-6 border-t border-neutral-200 pt-6">
            <div className="text-xs text-neutral-500">Desde</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="price-usd text-4xl font-semibold tracking-tight text-neutral-950">
                $1
              </span>
              <span className="price-pen text-4xl font-semibold tracking-tight text-neutral-950">
                S/ 4
              </span>
              <span className="price-eur text-4xl font-semibold tracking-tight text-neutral-950">
                €1
              </span>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/packages"
              className="inline-flex h-11 items-center justify-center border border-neutral-950 bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100"
            >
              Ver paquetes →
            </Link>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-8 md:mt-0">
          <div className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Opción B
          </div>
          <div className="mt-4 text-2xl font-semibold tracking-tight">
            Servicios individuales
          </div>
          <p className="mt-3 text-sm text-neutral-600">
            Ajusta por campaña con granularidad total. Ideal para pruebas A/B y
            escalado progresivo.
          </p>

          <div className="mt-6">
            <Link
              href="/services"
              className="inline-flex h-11 items-center justify-center border border-neutral-950 bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100"
            >
              Explorar servicios →
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-8">
        <div className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Métodos de pago
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-neutral-200 p-4">
            <div className="text-sm font-semibold">Tarjeta</div>
            <div className="mt-1 text-sm text-neutral-600">
              Checkout PayPal (card)
            </div>
          </div>
          <div className="rounded-lg border border-neutral-200 p-4">
            <div className="text-sm font-semibold">PayPal</div>
            <div className="mt-1 text-sm text-neutral-600">
              Paga con tu cuenta PayPal
            </div>
          </div>
          <div className="rounded-lg border border-neutral-200 p-4">
            <div className="text-sm font-semibold">Cripto</div>
            <div className="mt-1 text-sm text-neutral-600">
              Coinbase Commerce
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-neutral-950 bg-white p-8">
        <div className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Demo · Checkout
        </div>
        <div className="mt-4 text-xl font-semibold tracking-tight">
          PayPal Checkout server-side
        </div>
        <p className="mt-2 text-sm text-neutral-600">
          Prueba el flujo de pago con PayPal.
        </p>
        <div className="mt-6">
          <PayPalCheckout amountUsd="29.00" referenceId="starter" />
        </div>
      </div>
    </PageShell>
  );
}
