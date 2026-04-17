"use client";

import { useEffect, useMemo, useState } from "react";
import { BUNDLES } from "@/lib/bundles";
import { PayPalCheckout } from "@/components/paypal-checkout";
import { Input, Select } from "@/components/ui";
import { useCurrency } from "@/components/currency-switch";
import {
  type Currency,
  EXCHANGE_RATES,
  formatPrice,
  applyMargin,
  getMinimumQuantityForDollar,
} from "@/lib/pricing";

declare global {
  interface Window {
    Tawk_API?: {
      open: () => void;
    };
  }
}

type OfferType = "bundle" | "service";
type Provider = "paypal" | "crypto";

const CRYPTO_WALLETS = {
  BTC: { address: "bc1qcc6lqafhxdz2fykyw8x8mayfv0efrfcnwkvaj4", name: "Bitcoin (BTC)" },
  ETH: { address: "0x60747F6E26dE20236E7A98E127934c3DefA4C60C", name: "Ethereum (ETH)" },
  SOL: { address: "DFHQxkSiD8wXi2SLREfpNKQLS2zmqDYXSDqbRj4J7t1w", name: "Solana (SOL)" },
  LTC: { address: "ltc1q0nyphh02acpr4gjvpz96fp0dxkpfl7shg85emx", name: "Litecoin (LTC)" },
} as const;

export function CheckoutForm({
  initial,
}: {
  initial?: Partial<{
    offerType: OfferType;
    bundleId: string;
    serviceId: string;
    quantity: string;
    link: string;
    email: string;
    provider: Provider;
  }>;
}) {
  const [offerType, setOfferType] = useState<OfferType>(
    initial?.offerType ?? "bundle",
  );
  const [bundleId, setBundleId] = useState<string>(
    initial?.bundleId ?? (BUNDLES[0]?.id ?? "starter"),
  );
  const [serviceId, setServiceId] = useState<string>(initial?.serviceId ?? "1");
  const [quantity, setQuantity] = useState<string>(initial?.quantity ?? "1");
  const [link, setLink] = useState<string>(initial?.link ?? "");
  const [email, setEmail] = useState<string>(initial?.email ?? "");
  const [provider, setProvider] = useState<Provider>(
    initial?.provider === "crypto" ? "crypto" : "paypal",
  );

  const [orderId, setOrderId] = useState<string | null>(null);
  const [priceUsd, setPriceUsd] = useState<string>("0.00");
  const [error, setError] = useState<string | null>(null);
  const [cryptoPaymentReady, setCryptoPaymentReady] = useState(false);
  const [copiedWallet, setCopiedWallet] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const [serviceRateUsdPer1k, setServiceRateUsdPer1k] = useState<number | null>(
    null,
  );
  const [serviceDetails, setServiceDetails] = useState<{
    name: string;
    category?: string;
    min?: number;
    max?: number;
    type?: string;
  } | null>(null);
  const [servicesLoading, setServicesLoading] = useState(false);

  const { currency: currencyKey, code: currencyCode } = useCurrency();
  const currency = currencyKey as Currency;

  const computed = useMemo(() => {
    const q = Number(quantity);
    const validQty = Number.isFinite(q) && q > 0 ? q : 1;
    const bundle = BUNDLES.find((b) => b.id === bundleId) ?? BUNDLES[0];
    const totalBundle = (bundle?.priceUsd ?? 0) * validQty;
    return { validQty, bundle, totalBundle };
  }, [quantity, bundleId]);

  useEffect(() => {
    const setFromServices = async () => {
      if (offerType !== "service") {
        setServiceDetails(null);
        return;
      }
      const id = Number(serviceId);
      if (!Number.isFinite(id) || id <= 0) {
        setServiceDetails(null);
        return;
      }

      setServicesLoading(true);
      try {
        const res = await fetch("/api/peakerr/services", { method: "POST" });
        const json = (await res.json()) as
          | {
              services: Array<{
                service: number;
                name?: string;
                category?: string;
                rate?: string | number;
                min?: number;
                max?: number;
                type?: string;
              }>;
            }
          | { error: string };
        if (!res.ok || "error" in json) return;

        const svc = json.services.find((s) => s.service === id);
        const rateNum =
          svc?.rate === undefined
            ? null
            : typeof svc.rate === "number"
              ? svc.rate
              : Number(String(svc.rate).replace(",", "."));
        if (!rateNum || Number.isNaN(rateNum)) return;
        setServiceRateUsdPer1k(rateNum);
        
        const minQty = svc?.min;
        const maxQty = svc?.max;
        
        const calculatedMinQty = minQty ? getMinimumQuantityForDollar(rateNum, minQty) : 1;
        
        setServiceDetails({
          name: svc?.name ?? `Servicio #${id}`,
          category: svc?.category,
          min: calculatedMinQty,
          max: maxQty,
          type: svc?.type,
        });
        
        if (!quantity || Number(quantity) < calculatedMinQty) {
          setQuantity(String(calculatedMinQty));
        }
      } finally {
        setServicesLoading(false);
      }
    };

    setFromServices();
  }, [offerType, serviceId]);

  const computedDisplayTotal = useMemo(() => {
    if (offerType === "bundle") return computed.totalBundle;
    if (!serviceRateUsdPer1k) return null;
    return (applyMargin(serviceRateUsdPer1k) * computed.validQty) / 1000;
  }, [offerType, computed.totalBundle, computed.validQty, serviceRateUsdPer1k]);

  const create = async () => {
    setError(null);
    setCryptoPaymentReady(false);
    setCreating(true);
    try {
      const q = computed.validQty;
      const payload =
        offerType === "bundle"
          ? { email, offerType, bundleId, quantity: q, link }
          : {
              email,
              offerType,
              serviceId: Number(serviceId),
              quantity: q,
              link,
            };

      const res = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      let json;
      const text = await res.text();
      try {
        json = JSON.parse(text);
      } catch {
        throw new Error(`Error del servidor (${res.status}): ${text.slice(0, 200) || "(respuesta vacía)"}`);
      }
      
      if (!res.ok) throw new Error(json?.error ?? "No se pudo crear la orden");

      const id = json?.order?.id as string;
      const total = (json?.order?.priceUsd as string) ?? "0.00";
      setOrderId(id);
      setPriceUsd(total);

      if (provider === "crypto") {
        setCryptoPaymentReady(true);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error");
    } finally {
      setCreating(false);
    }
  };

  const copyWallet = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedWallet(address);
    setTimeout(() => setCopiedWallet(null), 2000);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="rounded-2xl border border-neutral-200 bg-white p-8">
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">
          Paso 1 de 2
        </div>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-950">
          Configura tu pedido
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Completa los detalles y procede al pago. Tu orden se procesa automáticamente tras la confirmación.
        </p>

        <div className="mt-8 rounded-xl border border-neutral-100 bg-neutral-50 p-5">
          <div className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            Total estimado
          </div>
          <div className="mt-2 flex items-baseline gap-3">
            <div className="text-3xl font-semibold tracking-tight text-neutral-950">
              {computedDisplayTotal === null
                ? "—"
                : formatPrice(computedDisplayTotal, currency)}
            </div>
            <div className="text-xs text-neutral-500">
              {servicesLoading ? "cargando rate…" : offerType === "service" ? "por 1000 unidades" : currencyCode.toUpperCase()}
            </div>
          </div>
          {computedDisplayTotal !== null && currency !== "usd" && (
            <div className="mt-1 text-xs text-neutral-400">
              (≈ ${computedDisplayTotal.toFixed(2)} USD)
            </div>
          )}
        </div>

        <div className="mt-8 space-y-6">
          <Select
            label="Tipo de oferta"
            value={offerType}
            onChange={(e) => setOfferType(e.target.value as OfferType)}
            options={[
              { value: "bundle", label: "Paquete preconfigurado" },
              { value: "service", label: "Servicio individual (ID)" },
            ]}
          />

          {offerType === "bundle" ? (
            <Select
              label="Paquete"
              value={bundleId}
              onChange={(e) => setBundleId(e.target.value)}
              options={BUNDLES.map((b) => ({
                value: b.id,
                label: `${b.name} — ${formatPrice(b.priceUsd, currency)}`,
              }))}
            />
          ) : (
            <>
              <Input
                label="ID del servicio (Peakerr)"
                type="number"
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                placeholder="Ej: 1234"
                min={1}
              />
              {servicesLoading && (
                <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-500">
                  Cargando detalles del servicio...
                </div>
              )}
              {serviceDetails && !servicesLoading && (
                <div className="rounded-xl border border-neutral-200 bg-gradient-to-br from-neutral-50 to-white p-5 transition-all duration-300">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">
                        {serviceDetails.category ?? "Servicio"} · #{serviceId}
                      </div>
                      <h3 className="mt-1 truncate text-base font-semibold text-neutral-950">
                        {serviceDetails.name}
                      </h3>
                    </div>
                    <div className="shrink-0 rounded-xl bg-neutral-950 px-4 py-2 text-sm font-semibold text-white">
                      {formatPrice(applyMargin(serviceRateUsdPer1k ?? 0), currency)}/1k
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-neutral-100 bg-white p-3">
                      <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">
                        Rango
                      </div>
                      <div className="mt-1 text-sm font-semibold text-neutral-950">
                        {serviceDetails.min ?? "—"}{serviceDetails.min && serviceDetails.max ? "–" : ""}{serviceDetails.max ?? ""}
                      </div>
                    </div>
                    <div className="rounded-lg border border-neutral-100 bg-white p-3">
                      <div className="text-[10px] font-medium uppercase tracking-wider text-neutral-400">
                        Tipo
                      </div>
                      <div className="mt-1 text-sm font-semibold text-neutral-950">
                        {serviceDetails.type ?? "—"}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          <Input
            label="Cantidad"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min={1}
            placeholder="1"
          />
          
          {offerType === "service" && serviceDetails && serviceDetails.min && Number(quantity) > 0 && Number(quantity) < serviceDetails.min && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <div className="flex items-center gap-2 text-red-700">
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs font-medium">
                  La cantidad mínima es {serviceDetails.min?.toLocaleString()} unidades (~$1.00 USD)
                </span>
              </div>
            </div>
          )}
          
          {offerType === "service" && serviceDetails && serviceDetails.max && Number(quantity) > serviceDetails.max && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <div className="flex items-center gap-2 text-red-700">
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs font-medium">
                  La cantidad máxima es {serviceDetails.max?.toLocaleString()} unidades
                </span>
              </div>
            </div>
          )}
          
          {offerType === "service" && serviceDetails && (
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <div className="flex items-start gap-3">
                <div className="shrink-0 rounded-full bg-blue-100 p-2">
                  <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-blue-900">¿Cómo funciona la cantidad?</h4>
                  <ul className="mt-2 space-y-1 text-xs text-blue-700">
                    <li>• <strong>El precio es por cada 1,000 unidades</strong> (likes, seguidores, etc.)</li>
                    <li>• <strong>Rango permitido:</strong> {serviceDetails.min?.toLocaleString()} - {serviceDetails.max?.toLocaleString()} unidades</li>
                    <li>• <strong>Ejemplo:</strong> Si pides 1,000 y el precio es $1.26/1k, pagarás $1.26</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          <Input
            label="URL del perfil o publicación"
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://instagram.com/tu_perfil"
            required
          />
          
          {offerType === "service" && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 rounded-full bg-amber-100 p-1.5">
                  <svg className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-xs font-medium text-amber-800">
                    ⚠️ Tu cuenta debe ser <strong>pública</strong> para recibir interacciones
                  </span>
                </div>
              </div>
            </div>
          )}

          <Input
            label="Email para recibir actualizaciones"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            required
          />

          <div className="rounded-xl border border-neutral-200 p-5">
            <div className="text-xs font-medium uppercase tracking-wider text-neutral-500 mb-3">
              Método de pago
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setProvider("paypal")}
                className={`flex-1 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  provider === "paypal"
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300"
                }`}
              >
                PayPal / Tarjeta
              </button>
              <button
                onClick={() => setProvider("crypto")}
                className={`flex-1 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  provider === "crypto"
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300"
                }`}
              >
                Cripto
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {cryptoPaymentReady && orderId && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-5">
              <p className="text-sm font-medium text-green-800">
                ¡Orden #{orderId} creada! Envía el pago a una de estas direcciones:
              </p>
              <p className="mt-1 text-xs text-green-700">
                Total a pagar: {formatPrice(parseFloat(priceUsd), currency)} (≈ ${priceUsd} USD)
              </p>
              <div className="mt-4 space-y-3">
                {Object.entries(CRYPTO_WALLETS).map(([key, wallet]) => (
                  <div key={key} className="flex items-center gap-2 rounded-lg bg-white p-3 border border-green-100">
                    <span className="w-12 shrink-0 text-xs font-semibold text-green-700">{key}</span>
                    <code className="flex-1 truncate text-xs text-neutral-600">{wallet.address}</code>
                    <button
                      onClick={() => copyWallet(wallet.address)}
                      className="shrink-0 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 transition-colors"
                    >
                      {copiedWallet === wallet.address ? "¡Copiado!" : "Copiar"}
                    </button>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-green-700">
                Una vez enviado, contacta a soporte con tu ID de transacción para confirmar.
              </p>
              <button
                onClick={() => {
                  if (window.Tawk_API) {
                    window.Tawk_API.open();
                  }
                }}
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Chatear con soporte
              </button>
            </div>
          )}

          {!cryptoPaymentReady && (
            <button
              onClick={create}
              disabled={creating}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-neutral-950 px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-neutral-800 disabled:opacity-50"
            >
              {creating ? (
                <>
                  <svg className="mr-2 h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Procesando...
                </>
              ) : (
                "Continuar al pago →"
              )}
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8">
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">
          Paso 2 de 2
        </div>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-950">
          Resumen
        </h2>

        <div className="mt-8 space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Tipo</span>
            <span className="font-medium text-neutral-950">
              {offerType === "bundle" ? "Paquete" : "Servicio individual"}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Cantidad</span>
            <span className="font-medium text-neutral-950">{computed.validQty}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">Precio unitario</span>
            <span className="font-medium text-neutral-950">
              {offerType === "bundle"
                ? formatPrice(computed.bundle?.priceUsd ?? 0, currency)
                : serviceRateUsdPer1k
                  ? `${formatPrice(serviceRateUsdPer1k / 1000, currency)} / 1k`
                  : "—"}
            </span>
          </div>
          <div className="border-t border-neutral-200 pt-4">
            <div className="flex justify-between items-baseline">
              <span className="font-medium text-neutral-950">Total</span>
              <div className="text-right">
                <span className="text-2xl font-semibold text-neutral-950">
                  {computedDisplayTotal !== null
                    ? formatPrice(computedDisplayTotal, currency)
                    : "—"}
                </span>
                {computedDisplayTotal !== null && currency !== "usd" && (
                  <div className="text-xs text-neutral-400">
                    ${computedDisplayTotal.toFixed(2)} USD
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {orderId && provider === "paypal" && (
          <div className="mt-8">
            <PayPalCheckout amountUsd={priceUsd} referenceId={orderId} />
          </div>
        )}

        <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
              <svg className="h-4 w-4 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-neutral-950">Pago 100% seguro</div>
              <p className="mt-1 text-xs text-neutral-600">
                Procesamos con PayPal, tarjeta bancaria o crypto. Tu información está protegida.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}