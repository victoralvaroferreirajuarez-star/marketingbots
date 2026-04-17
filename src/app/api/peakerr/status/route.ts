import { NextResponse } from "next/server";
import { PeakerrClient } from "@/lib/peakerr";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  const orderId = id ? Number(id) : NaN;
  if (!orderId || Number.isNaN(orderId)) {
    return NextResponse.json({ error: "Missing/invalid id" }, { status: 400 });
  }

  const client = new PeakerrClient();
  const status = await client.getStatus(orderId);
  return NextResponse.json({ orderId, status });
}

