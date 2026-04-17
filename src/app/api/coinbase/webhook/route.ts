import { NextResponse } from "next/server";
import {
  getCoinbaseWebhookSecret,
  verifyCoinbaseCommerceSignature,
} from "@/lib/coinbase";
import { getOrder, updateOrder } from "@/lib/orders";
import { PeakerrClient } from "@/lib/peakerr";

export const runtime = "nodejs";

interface CoinbaseEvent {
  event?: {
    type?: string;
    data?: {
      id?: string;
      code?: string;
      metadata?: Record<string, string>;
    };
  };
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("X-CC-Webhook-Signature");
  const ok = verifyCoinbaseCommerceSignature({
    rawBody,
    signature,
    secret: getCoinbaseWebhookSecret(),
  });

  if (!ok) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: CoinbaseEvent;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const type = event?.event?.type ?? null;
  const chargeId = event?.event?.data?.id ?? null;
  const chargeCode = event?.event?.data?.code ?? null;

  const metaOrderId = event?.event?.data?.metadata?.orderId ?? null;
  if (metaOrderId && (type === "charge:confirmed" || type === "charge:resolved")) {
    const existing = await getOrder(String(metaOrderId));
    if (existing) {
      await updateOrder(existing.id, {
        status: "paid",
        paymentProvider: "crypto",
        paymentIntentId: String(chargeId ?? chargeCode ?? "crypto"),
      });

      try {
        const peakerr = new PeakerrClient();
        let peakerrOrderId: number | undefined;
        if (existing.offerType === "bundle") {
          const result = await peakerr.addOrder({
            service: Number(existing.peakerrServiceId),
            link: existing.link,
            quantity: existing.quantity,
          });
          peakerrOrderId = result.order;
        } else if (existing.offerType === "service") {
          const result = await peakerr.addOrder({
            service: Number(existing.peakerrServiceId),
            link: existing.link,
            quantity: existing.quantity,
          });
          peakerrOrderId = result.order;
        }
        if (peakerrOrderId) {
          await updateOrder(existing.id, {
            peakerrOrderId,
            status: "paid",
          });
        }
      } catch {
        console.error("Peakerr order creation failed:", metaOrderId);
      }
    }
  }

  return NextResponse.json({ received: true });
}
