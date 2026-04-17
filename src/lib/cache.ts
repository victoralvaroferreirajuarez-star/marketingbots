type CacheEntry<T> = { value: T; expiresAt: number };

const globalForCache = globalThis as unknown as {
  __mb_cache?: Map<string, CacheEntry<unknown>>;
};

function getMap() {
  if (!globalForCache.__mb_cache) globalForCache.__mb_cache = new Map();
  return globalForCache.__mb_cache;
}

export function getCache<T>(key: string): T | undefined {
  const m = getMap();
  const hit = m.get(key);
  if (!hit) return undefined;
  if (Date.now() > hit.expiresAt) {
    m.delete(key);
    return undefined;
  }
  return hit.value as T;
}

export function setCache<T>(key: string, value: T, ttlMs: number) {
  const m = getMap();
  m.set(key, { value, expiresAt: Date.now() + ttlMs });
}

