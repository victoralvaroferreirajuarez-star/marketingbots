import { NextResponse } from "next/server";
import { getCoinbaseApiKey } from "@/lib/coinbase";

export const runtime = "nodejs";

interface CoinbaseResponse {
  error?: string;
  data?: {
    id?: string;
    code?: string;
    hosted_url?: string;
  };
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | {
        name?: string;
        description?: string;
        amountUsd?: string;
        metadata?: Record<string, string>;
      }
    | null;

  const amountUsd = body?.amountUsd?.trim();
  if (!amountUsd || !/^\d+(\.\d{2})$/.test(amountUsd)) {
    return NextResponse.json(
      { error: "Invalid amountUsd. Expected format: 10.00" },
      { status: 400 },
    );
  }

  const origin = req.headers.get("origin") ?? "http://localhost:3000";

  const payload = {
    name: body?.name ?? "Kynto",
    description: body?.description ?? "Pago en cripto",
    local_price: { amount: amountUsd, currency: "USD" },
    pricing_type: "fixed_price",
    metadata: body?.metadata ?? {},
    redirect_url: `${origin}/pricing?crypto=success`,
    cancel_url: `${origin}/pricing?crypto=cancel`,
  };

  const res = await fetch("https://api.commerce.coinbase.com/charges", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-CC-Api-Key": getCoinbaseApiKey(),
      "X-CC-Version": "2018-03-22",
    },
    body: JSON.stringify(payload),
  });

  const json = (await res.json().catch(() => null)) as CoinbaseResponse | null;
  if (!res.ok) {
    return NextResponse.json(
      { error: json?.error ?? "Coinbase create charge failed", details: json },
      { status: 500 },
    );
  }

  return NextResponse.json({
    id: json?.data?.id ?? null,
    code: json?.data?.code ?? null,
    hostedUrl: json?.data?.hosted_url ?? null,
  });
}
