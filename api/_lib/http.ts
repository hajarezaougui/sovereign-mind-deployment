import { requireUser } from './auth.js';
import { rateLimited } from './rateLimit.js';

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
export const num = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
export const arr = <T>(v: unknown, fn: (x: any) => T, max = 20): T[] => (Array.isArray(v) ? v.slice(0, max).map(fn) : []);

/** Auth + rate limit + JSON body parsing shared by every AI endpoint. */
export async function guard(req: Request, name: string, max = 10): Promise<{ body: Record<string, any> } | Response> {
  const user = await requireUser(req);
  if (!user) return json({ error: 'unauthorized' }, 401);
  if (rateLimited(`${name}:${user.id}`, max)) return json({ error: 'rate_limited' }, 429);
  try { return { body: await req.json() }; } catch { return json({ error: 'invalid_json' }, 400); }
}
