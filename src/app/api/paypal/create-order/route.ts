import { NextResponse } from "next/server";
import { buildOrderRequest, getPayPalControllers } from "@/lib/paypal";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { amountUsd?: string; referenceId?: string }
    | null;

  const amountUsd = body?.amountUsd?.trim();
  const referenceId = body?.referenceId?.trim() ?? "kynto";

  if (!amountUsd || !/^\d+(\.\d{2})$/.test(amountUsd)) {
    return NextResponse.json(
      { error: "Invalid amountUsd. Expected format: 10.00" },
      { status: 400 },
    );
  }

  const origin = req.headers.get("origin") ?? "http://localhost:3000";
  const returnUrl = `${origin}/pricing?paid=1`;
  const cancelUrl = `${origin}/pricing?cancelled=1`;

  try {
    const { orders } = getPayPalControllers();
    const orderRequest = buildOrderRequest({
      amountUsd,
      referenceId,
      returnUrl,
      cancelUrl,
    });

    const resp = await orders.createOrder({
      body: orderRequest,
      prefer: "return=representation",
    });

    const approve =
      resp.result.links?.find((l) => l.rel === "approve")?.href ?? null;

    return NextResponse.json({
      id: resp.result.id,
      status: resp.result.status,
      approveUrl: approve,
    });
  } catch (error) {
    console.error("PayPal create-order error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "PayPal error" },
      { status: 500 },
    );
  }
}

