import { NextResponse } from "next/server";
import { BUNDLES } from "@/lib/bundles";
import { createOrder } from "@/lib/orders";
import { PeakerrClient } from "@/lib/peakerr";
import { applyMargin } from "@/lib/pricing";

export const runtime = "nodejs";

function toUsd(value: number) {
  return value.toFixed(2);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as
      | {
          email?: string;
          offerType?: "bundle" | "service";
          bundleId?: string;
          serviceId?: number;
          quantity?: number;
          link?: string;
        }
      | null;

    if (!body) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const email = body?.email?.trim();
    const offerType = body?.offerType;
    const link = body?.link?.trim();
    const quantity = body?.quantity ?? 0;

    if (!email || !offerType || !link || !Number.isFinite(quantity) || quantity <= 0) {
      return NextResponse.json(
        { error: "Missing/invalid fields: email, offerType, link, quantity" },
        { status: 400 },
      );
    }

    if (offerType === "bundle") {
      const bundle = BUNDLES.find((b) => b.id === body?.bundleId);
      if (!bundle) {
        return NextResponse.json({ error: "Invalid bundleId" }, { status: 400 });
      }

      const order = await createOrder({
        email,
        offerType: "bundle",
        bundleId: bundle.id,
        quantity,
        link,
        priceUsd: toUsd(bundle.priceUsd * quantity),
      });
      return NextResponse.json({ order });
    }

    const serviceId = body?.serviceId;
    if (!serviceId || !Number.isFinite(serviceId)) {
      return NextResponse.json({ error: "Invalid serviceId" }, { status: 400 });
    }

    let priceUsd = "0.00";
    try {
      const client = new PeakerrClient();
      const services = await client.listServices();
      const svc = services.find((s) => s.service === serviceId);
      const rate =
        svc?.rate === undefined
          ? null
          : typeof svc.rate === "number"
            ? svc.rate
            : Number(String(svc.rate).replace(",", "."));
      if (rate && !Number.isNaN(rate)) {
        priceUsd = toUsd((applyMargin(rate) * quantity) / 1000);
      }
    } catch (e) {
      console.error("Peakerr error:", e);
    }

    const order = await createOrder({
      email,
      offerType: "service",
      peakerrServiceId: serviceId,
      quantity,
      link,
      priceUsd,
    });

    return NextResponse.json({ order, priced: priceUsd !== "0.00" });
  } catch (e) {
    console.error("Order create error:", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 },
    );
  }
}

