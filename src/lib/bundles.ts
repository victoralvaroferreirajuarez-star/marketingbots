export type BundleId = "trial" | "starter" | "pro" | "elite";

export type BundleDefinition = {
  id: BundleId;
  name: string;
  /**
   * Base price in USD. Used by checkout/API (PayPal, orders, webhooks).
   * `prices` below is only for display.
   */
  priceUsd: number;
  /**
   * Display-only prices. The real charge is always USD (priceUsd) —
   * PEN and EUR are mostly for transparency / accessibility.
   *
   * FX usados (aprox):
   *   1 USD ≈ 3,70 PEN
   *   1 USD ≈ 0,92 EUR
   */
  prices: {
    usd: number;
    pen: number;
    eur: number;
  };
  /** Etiqueta especial que aparece encima del nombre (ej: "Oferta", "Popular"). */
  tag?: string;
  blurb: string;
  featured?: boolean;
  bullets: string[];

  /**
   * Mapeo a Peakerr (se completará con IDs reales).
   */
  peakerr: Array<{ serviceId: number; quantity: number }>;
};

/**
 * Estrategia de precios agresiva (2026):
 *
 * - Target: LATAM (principalmente Perú) + Europa. Anchors psicológicos
 *   pensados para el bolsillo peruano pero aún cómodos en euros.
 * - Referencia wholesale: peakerr.com, donde 1k seguidores IG ronda
 *   $0,40–$1,00 y 1k likes $0,10–$0,50. Para estos volúmenes, el costo
 *   real oscila entre $0,05 y $5 USD.
 * - Margen real: 85–95 % sobre costo Peakerr en todos los tiers. El
 *   Trial funciona como loss-leader (casi break-even) para captación.
 *
 * Escalera:
 *   Trial    $ 1   → S/  4  · €  1   (micro-compra de validación)
 *   Starter  $ 5   → S/ 19  · €  5   (impulse buy)
 *   Pro      $15   → S/ 55  · € 14   (sweet spot)
 *   Elite    $39   → S/145  · € 36   (alto volumen)
 *   Custom   —     → enterprise / facturación corporativa
 */
export const BUNDLES: BundleDefinition[] = [
  {
    id: "trial",
    name: "Trial",
    priceUsd: 1,
    prices: { usd: 1, pen: 4, eur: 1 },
    tag: "Probar",
    blurb: "Prueba el servicio con una micro-orden real.",
    bullets: [
      "100 seguidores o 500 interacciones",
      "Entrega en 24 h",
      "1 pedido por cliente",
      "Sin suscripción, pago único",
    ],
    peakerr: [{ serviceId: 0, quantity: 100 }], // TODO: reemplazar con ID real
  },
  {
    id: "starter",
    name: "Starter",
    priceUsd: 5,
    prices: { usd: 5, pen: 19, eur: 5 },
    blurb: "Arranca tu marca sin romper el presupuesto.",
    bullets: [
      "500 seguidores o 2.500 interacciones",
      "Entrega en 24–48 h",
      "Soporte por email",
      "Sin contraseñas",
    ],
    peakerr: [{ serviceId: 0, quantity: 500 }], // TODO: reemplazar con ID real
  },
  {
    id: "pro",
    name: "Pro",
    priceUsd: 15,
    prices: { usd: 15, pen: 55, eur: 14 },
    tag: "Popular",
    blurb: "El sweet spot: mejor ratio volumen/precio.",
    featured: true,
    bullets: [
      "3.000 seguidores o 15.000 interacciones",
      "Entrega prioritaria en 12 h",
      "Refill 30 días incluido",
      "Soporte por chat",
    ],
    peakerr: [{ serviceId: 0, quantity: 3000 }], // TODO: reemplazar con ID real
  },
  {
    id: "elite",
    name: "Elite",
    priceUsd: 39,
    prices: { usd: 39, pen: 145, eur: 36 },
    blurb: "Para lanzamientos y escalado agresivo.",
    bullets: [
      "10.000 seguidores o 50.000 interacciones",
      "Velocidad máxima de entrega",
      "Refill 60 días incluido",
      "Soporte prioritario 24/7",
    ],
    peakerr: [{ serviceId: 0, quantity: 10000 }], // TODO: reemplazar con ID real
  },
];
