import {
  Client,
  Environment,
  LogLevel,
  OrdersController,
  CheckoutPaymentIntent,
  type OrderRequest,
} from "@paypal/paypal-server-sdk";

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

export function getPayPalControllers() {
  const clientId = requiredEnv("NEXT_PUBLIC_PAYPAL_CLIENT_ID");
  const secret = requiredEnv("PAYPAL_CLIENT_SECRET");
  const envRaw = (process.env.PAYPAL_ENV ?? "").toLowerCase();
  const environment =
    envRaw === "production" || envRaw === "live"
      ? Environment.Production
      : Environment.Sandbox;

  const client = new Client({
    clientCredentialsAuthCredentials: {
      oAuthClientId: clientId,
      oAuthClientSecret: secret,
    },
    environment,
    logging: {
      logLevel: LogLevel.Warn,
    },
  });

  return { client, orders: new OrdersController(client) };
}

export function buildOrderRequest(input: {
  amountUsd: string;
  referenceId: string;
  returnUrl: string;
  cancelUrl: string;
}): OrderRequest {
  return {
    intent: CheckoutPaymentIntent.Capture,
    purchaseUnits: [
      {
        referenceId: input.referenceId,
        amount: {
          currencyCode: "USD",
          value: input.amountUsd,
        },
      },
    ],
    applicationContext: {
      returnUrl: input.returnUrl,
      cancelUrl: input.cancelUrl,
    },
  };
}

