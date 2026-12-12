/**
 * Best-effort in-memory limiter (per warm serverless instance).
 * For strict limits across instances use a shared store such as Upstash Redis.
 */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 10, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) { hits.set(key, recent); return true; }
  recent.push(now); hits.set(key, recent);
  return false;
}
