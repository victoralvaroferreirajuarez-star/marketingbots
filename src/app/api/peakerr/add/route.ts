import { NextResponse } from "next/server";
import { PeakerrClient } from "@/lib/peakerr";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { service?: number; link?: string; quantity?: number }
    | null;

  if (!body?.service || !body.link || !body.quantity) {
    return NextResponse.json(
      { error: "Missing required fields: service, link, quantity" },
      { status: 400 },
    );
  }

  const client = new PeakerrClient();

  let result;
  try {
    result = await client.addOrder({
      service: body.service,
      link: body.link,
      quantity: body.quantity,
    });
  } catch (error) {
    console.error("Peakerr API Error:", error);
    return NextResponse.json(
      { error: "Peakerr API error", details: String(error) },
      { status: 502 },
    );
  }

  return NextResponse.json({ peakerrOrder: result.order });
}

