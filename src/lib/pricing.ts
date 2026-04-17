export type Currency = "usd" | "pen" | "eur";

export const EXCHANGE_RATES: Record<Currency, number> = {
  usd: 1,
  pen: 3.8,
  eur: 0.92,
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  usd: "$",
  pen: "S/",
  eur: "€",
};

export const MARGIN_MULTIPLIER = 1.5;

export function formatPrice(amountUsd: number, currency: Currency): string {
  const rate = EXCHANGE_RATES[currency];
  const converted = amountUsd * rate;
  return `${CURRENCY_SYMBOLS[currency]}${converted.toFixed(2)}`;
}

export function applyMargin(rateUsdPer1k: number): number {
  return rateUsdPer1k * MARGIN_MULTIPLIER;
}

export function getMinimumQuantityForDollar(
  rateUsdPer1k: number,
  peakerrMin: number
): number {
  const pricePerUnitWithMargin = (applyMargin(rateUsdPer1k)) / 1000;
  if (!pricePerUnitWithMargin || pricePerUnitWithMargin <= 0) return peakerrMin;
  const qtyForOneDollar = Math.ceil(1 / pricePerUnitWithMargin);
  return Math.max(qtyForOneDollar, peakerrMin);
}

export function formatServicePrice(
  rateUsdPer1k: number | string | undefined,
  currency: Currency
): string {
  if (rateUsdPer1k === undefined || rateUsdPer1k === null) {
    return "—";
  }

  const rateNum =
    typeof rateUsdPer1k === "number"
      ? rateUsdPer1k
      : parseFloat(String(rateUsdPer1k).replace(",", "."));

  if (isNaN(rateNum)) {
    return "—";
  }

  const rateWithMargin = applyMargin(rateNum);
  return formatPrice(rateWithMargin, currency);
}
