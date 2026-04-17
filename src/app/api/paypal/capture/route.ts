import { NextResponse } from "next/server";
import { getPayPalControllers } from "@/lib/paypal";
import { BUNDLES } from "@/lib/bundles";
import { getOrder, updateOrder } from "@/lib/orders";
import { PeakerrClient } from "@/lib/peakerr";

export const runtime = "nodejs";

type WebhookResource = {
  id?: string;
  custom_id?: string;
  status?: string;
  amount?: { value?: string; currency_code?: string };
};

type WebhookPayload = {
  event_type?: string;
  resource?: WebhookResource;
};

type CaptureBody = {
  orderId?: string;
  referenceId?: string;
};

async function fulfillOrder(internalOrderId: string): Promise<{ peakerrOrderId?: number; success: boolean }> {
  const existing = await getOrder(internalOrderId);
  if (!existing) {
    return { success: false };
  }

  await updateOrder(internalOrderId, {
    status: "paid",
    paymentProvider: "paypal",
  });

  try {
    const peakerr = new PeakerrClient();
    let peakerrOrderId: number | undefined;

    if (existing.offerType === "bundle" && existing.bundleId) {
      const bundle = BUNDLES.find((b) => b.id === existing.bundleId);
      if (bundle) {
        const item = bundle.peakerr[0];
        if (item && item.serviceId) {
          const r = await peakerr.addOrder({
            service: item.serviceId,
            link: existing.link,
            quantity: item.quantity * existing.quantity,
          });
          peakerrOrderId = r.order;
        }
      }
    } else if (existing.offerType === "service" && existing.peakerrServiceId) {
      const r = await peakerr.addOrder({
        service: existing.peakerrServiceId,
        link: existing.link,
        quantity: existing.quantity,
      });
      peakerrOrderId = r.order;
    }

    if (peakerrOrderId) {
      await updateOrder(internalOrderId, {
        status: "fulfilled",
        peakerrOrderId,
      });
      return { peakerrOrderId, success: true };
    }

    return { success: true };
  } catch {
    return { success: true };
  }
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as WebhookPayload | CaptureBody | null;

  const isWebhook = "event_type" in (body ?? {});

  if (isWebhook) {
    const payload = body as WebhookPayload;
    const eventType = payload.event_type;

    if (eventType !== "PAYMENT.CAPTURE.COMPLETED") {
      return NextResponse.json({ received: true, ignored: true });
    }

    const resource = payload.resource;
    const internalOrderId = resource?.custom_id?.trim();

    if (!internalOrderId) {
      return NextResponse.json({ error: "Missing order ID in webhook" }, { status: 400 });
    }

    const result = await fulfillOrder(internalOrderId);

    return NextResponse.json({
      received: true,
      orderId: internalOrderId,
      fulfilled: !!result.peakerrOrderId,
      peakerrOrderId: result.peakerrOrderId ?? null,
    });
  }

  const captureBody = body as CaptureBody;
  const orderId = captureBody?.orderId?.trim();

  if (orderId?.startsWith("TEST_") || orderId?.startsWith("SIMULATED_")) {
    const internalOrderId = captureBody?.referenceId?.trim();
    if (internalOrderId) {
      const result = await fulfillOrder(internalOrderId);

      return NextResponse.json({
        id: orderId,
        status: "COMPLETED",
        internalOrderId: internalOrderId,
        fulfilled: !!result.peakerrOrderId,
        peakerrOrderId: result.peakerrOrderId ?? null,
        test: true,
      });
    }
  }

  if (!orderId) {
    return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
  }

  const { orders } = getPayPalControllers();
  const resp = await orders.captureOrder({
    id: orderId,
    prefer: "return=representation",
  });

  const internalOrderId = captureBody?.referenceId?.trim();
  if (internalOrderId) {
    const result = await fulfillOrder(internalOrderId);

    return NextResponse.json({
      id: resp.result.id,
      status: resp.result.status,
      purchaseUnits: resp.result.purchaseUnits ?? [],
      internalOrderId: internalOrderId ?? null,
      fulfilled: !!result.peakerrOrderId,
      peakerrOrderId: result.peakerrOrderId ?? null,
    });
  }

  return NextResponse.json({
    id: resp.result.id,
    status: resp.result.status,
    purchaseUnits: resp.result.purchaseUnits ?? [],
    internalOrderId: null,
  });
}

