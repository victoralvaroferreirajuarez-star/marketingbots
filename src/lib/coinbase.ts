import crypto from "node:crypto";

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

export function getCoinbaseApiKey() {
  return requiredEnv("COINBASE_COMMERCE_API_KEY");
}

export function getCoinbaseWebhookSecret() {
  return requiredEnv("COINBASE_COMMERCE_WEBHOOK_SECRET");
}

export function verifyCoinbaseCommerceSignature(input: {
  rawBody: string;
  signature: string | null;
  secret: string;
}) {
  if (!input.signature) return false;
  const expected = crypto
    .createHmac("sha256", input.secret)
    .update(input.rawBody, "utf8")
    .digest("hex");

  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(input.signature, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

