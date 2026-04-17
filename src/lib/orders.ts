import crypto from "node:crypto";

export type OrderStatus = "pending" | "paid" | "failed" | "fulfilled";
export type PaymentProvider = "paypal" | "crypto";

export type Order = {
  id: string;
  email: string;
  offerType: "bundle" | "service";
  bundleId?: string;
  peakerrServiceId?: number;
  quantity: number;
  link: string;
  priceUsd: string;
  currency: "USD";
  paymentProvider?: PaymentProvider;
  paymentIntentId?: string;
  status: OrderStatus;
  peakerrOrderId?: number;
  createdAt: string;
  updatedAt: string;
};

const globalForOrders = globalThis as unknown as {
  __mb_orders?: Map<string, Order>;
};

function getMem() {
  if (!globalForOrders.__mb_orders) globalForOrders.__mb_orders = new Map();
  return globalForOrders.__mb_orders;
}

function nowIso() {
  return new Date().toISOString();
}

export async function createOrder(input: Omit<Order, "id" | "status" | "createdAt" | "updatedAt" | "currency"> & { currency?: "USD" }) {
  const id = crypto.randomUUID();
  const o: Order = {
    id,
    email: input.email,
    offerType: input.offerType,
    bundleId: input.bundleId,
    peakerrServiceId: input.peakerrServiceId,
    quantity: input.quantity,
    link: input.link,
    priceUsd: input.priceUsd,
    currency: "USD",
    status: "pending",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  getMem().set(id, o);
  return o;
}

export async function getOrder(id: string) {
  return getMem().get(id) ?? null;
}

export async function updateOrder(id: string, patch: Partial<Order>) {
  const existing = getMem().get(id);
  if (!existing) return null;
  const updated: Order = { ...existing, ...patch, updatedAt: nowIso() };
  getMem().set(id, updated);
  return updated;
}

export async function getAllOrders() {
  return [...getMem().values()];
}
