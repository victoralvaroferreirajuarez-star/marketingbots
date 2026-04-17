import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { getOrder } from "@/lib/orders";
import { OrderStatusCard } from "@/components/order-status-card";

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrder(id);

  if (!order) {
    return (
      <PageShell
        eyebrow="Orden"
        title="No encontrada."
        subtitle="La orden que buscas no existe o fue eliminada."
      >
        <div className="border border-neutral-200 bg-white p-10">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff3b30]">
            Error · 404
          </div>
          <div className="mt-3 text-2xl font-semibold tracking-tight">
            La orden no existe
          </div>
          <p className="mt-3 max-w-md text-sm leading-6 text-neutral-600">
            Verifica el enlace o vuelve al catálogo de paquetes.
          </p>
          <div className="mt-8">
            <Link
              href="/packages"
              className="inline-flex h-12 items-center justify-center bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Ver paquetes →
            </Link>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow={`Orden · ${order.id.slice(0, 8)}`}
      title="Confirmación del pedido."
      subtitle="Estado en tiempo real. Seguimiento directo desde Peakerr."
      actions={
        <Link
          href="/services"
          className="inline-flex h-11 items-center justify-center border border-neutral-950 bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100"
        >
          Seguir comprando →
        </Link>
      }
    >
      <div className="grid border border-neutral-200 md:grid-cols-2">
        <div className="bg-white p-8 md:border-r md:border-neutral-200 lg:p-10">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
            01 · Resumen
          </div>
          <div className="mt-5 text-2xl font-semibold tracking-tight">
            Detalles
          </div>

          <div className="mt-8 space-y-0">
            <Row k="Email" v={order.email} />
            <Row k="Tipo" v={order.offerType} />
            {order.bundleId ? <Row k="Paquete" v={order.bundleId} /> : null}
            {order.peakerrServiceId ? (
              <Row k="Servicio" v={`#${order.peakerrServiceId}`} />
            ) : null}
            <Row k="Cantidad" v={String(order.quantity)} />
            <Row k="Link" v={order.link} />
            <Row k="Total" v={`$${order.priceUsd} ${order.currency}`} />
            <Row k="Estado" v={order.status} last />
          </div>
        </div>

        <div className="border-t border-neutral-200 md:border-t-0">
          <OrderStatusCard
            peakerrOrderId={order.peakerrOrderId ?? null}
            internalStatus={order.status}
          />
        </div>
      </div>
    </PageShell>
  );
}

function Row({
  k,
  v,
  last,
}: {
  k: string;
  v: string;
  last?: boolean;
}) {
  return (
    <div
      className={[
        "flex items-start justify-between gap-4 py-4",
        last ? "" : "border-b border-neutral-200",
      ].join(" ")}
    >
      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
        {k}
      </div>
      <div className="max-w-[70%] break-words text-right text-sm font-semibold text-neutral-950">
        {v}
      </div>
    </div>
  );
}
