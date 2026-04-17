export type PeakerrService = {
  service: number;
  name: string;
  type?: string;
  category?: string;
  rate?: string | number;
  min?: string | number;
  max?: string | number;
  refill?: boolean;
  cancel?: boolean;
  [k: string]: unknown;
};

type PeakerrOk<T> = T;
type PeakerrError = { error: string } & Record<string, unknown>;

function assertEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

export class PeakerrClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly username: string;

  constructor(opts?: { baseUrl?: string; apiKey?: string; username?: string }) {
    this.baseUrl = (opts?.baseUrl ?? process.env.PEAKERR_API_BASE_URL ?? "https://peakerr.com/api/v2").trim();
    this.apiKey = (opts?.apiKey ?? process.env.PEAKERR_API_KEY ?? "").trim();
    this.username = (opts?.username ?? process.env.PEAKERR_USERNAME ?? "").trim();
  }

  private async postForm<T>(payload: Record<string, string | number | boolean | undefined>) {
    if (!this.apiKey) assertEnv("PEAKERR_API_KEY");

    const body = new URLSearchParams();
    body.set("key", this.apiKey);
    if (this.username) body.set("username", this.username);
    for (const [k, v] of Object.entries(payload)) {
      if (v === undefined) continue;
      body.set(k, String(v));
    }

    const res = await fetch(this.baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });

    const text = await res.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`Peakerr non-JSON response: ${text.slice(0, 200)}`);
    }

    if (!res.ok) {
      const errMsg =
        typeof data === "object" && data && "error" in data
          ? String((data as PeakerrError).error)
          : `HTTP ${res.status}`;
      throw new Error(`Peakerr error: ${errMsg}`);
    }

    if (typeof data === "object" && data && "error" in data) {
      throw new Error(`Peakerr error: ${String((data as PeakerrError).error)}`);
    }

    return data as PeakerrOk<T>;
  }

  async listServices(): Promise<PeakerrService[]> {
    return await this.postForm<PeakerrService[]>({ action: "services" });
  }

  async addOrder(input: { service: number; link: string; quantity: number }) {
    return await this.postForm<{ order: number }>({
      action: "add",
      service: input.service,
      link: input.link,
      quantity: input.quantity,
    });
  }

  async getStatus(orderId: number) {
    return await this.postForm<{
      charge?: string | number;
      start_count?: string | number;
      status: string;
      remains?: string | number;
      currency?: string;
    }>({ action: "status", order: orderId });
  }
}

