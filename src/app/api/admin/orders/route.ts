import { NextResponse } from "next/server";
import { getAllOrders } from "@/lib/orders";

export const runtime = "nodejs";

export async function GET() {
  try {
    const orders = await getAllOrders();
    const sorted = orders.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json({ orders: sorted });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
