import { NextResponse } from "next/server";
import { getOrder, updateOrder } from "@/lib/orders";
import { PeakerrClient } from "@/lib/peakerr";

export const runtime = "nodejs";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = await getOrder(id);

    if (!order) {
      return NextResponse.json({ error: "Orden no encontrada" }, { status: 404 });
    }

    if (!order.peakerrServiceId) {
      return NextResponse.json({ error: "La orden no tiene servicio Peakerr" }, { status: 400 });
    }

    const client = new PeakerrClient();
    const result = await client.addOrder({
      service: order.peakerrServiceId,
      link: order.link,
      quantity: order.quantity,
    });

    const updated = await updateOrder(id, {
      status: "fulfilled",
      peakerrOrderId: result.order,
    });

    return NextResponse.json({
      message: `Orden enviada a Peakerr. ID: ${result.order}`,
      order: updated,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Error procesando" },
      { status: 500 }
    );
  }
}
