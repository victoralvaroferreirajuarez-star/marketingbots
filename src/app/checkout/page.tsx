import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { CheckoutFormFromSearch } from "@/components/checkout-form-from-search";

export default function CheckoutPage() {
  return (
    <PageShell
      eyebrow="06 · Checkout"
      title="Completa tu pedido."
      subtitle="Rellena los datos y paga. Luego creamos el pedido en Peakerr automáticamente."
      actions={
        <Link
          href="/services"
          className="inline-flex h-11 items-center justify-center border border-neutral-950 bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100"
        >
          ← Volver a servicios
        </Link>
      }
    >
      <CheckoutFormFromSearch />
    </PageShell>
  );
}
