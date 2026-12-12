import { requireUser } from './_lib/auth.js';
import { callLlm } from './_lib/llm.js';
import { rateLimited } from './_lib/rateLimit.js';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');

interface EntityIn { id: string; name: string; sector?: string; riskScore?: number }
interface EventIn { headline: string; source?: string; severity?: string }

const SYSTEM = `You are a strategic risk analyst assistant for holding groups.
Use ONLY the entities and events provided by the user. Do not invent entities, figures, sources or facts.
If the data is insufficient, say so in "limitations".
Reply with a single JSON object:
{"situation": string, "signals": string[], "causalPath": [{"from": string, "to": string, "mechanism": string}],
 "recommendations": [{"title": string, "rationale": string, "priority": "high"|"medium"|"low"}],
 "confidence": number between 0 and 1, "limitations": string[]}
Write in the requested language.`;

export async function POST(req: Request): Promise<Response> {
  const user = await requireUser(req);
  if (!user) return json({ error: 'unauthorized' }, 401);
  if (rateLimited(`reasoning:${user.id}`)) return json({ error: 'rate_limited' }, 429);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: 'invalid_json' }, 400); }

  const entities: EntityIn[] = (Array.isArray(body.entities) ? body.entities : []).slice(0, 60).map((e: any) => ({
    id: str(e?.id, 64), name: str(e?.name, 120), sector: str(e?.sector, 60),
    riskScore: typeof e?.riskScore === 'number' ? e.riskScore : undefined,
  }));
  const events: EventIn[] = (Array.isArray(body.events) ? body.events : []).slice(0, 20).map((e: any) => ({
    headline: str(e?.headline, 300), source: str(e?.source, 80), severity: str(e?.severity, 20),
  }));
  const language = body.language === 'fr' ? 'French' : 'English';
  if (!entities.length || !events.length) return json({ error: 'entities_and_events_required' }, 400);

  try {
    const r = await callLlm(SYSTEM, JSON.stringify({ language, entities, events }));
    const reasoning = JSON.parse(r.text);
    return json({ provider: r.provider, model: r.model, generatedByAI: true, reasoning });
  } catch {
    return json({ error: 'llm_unavailable' }, 502);
  }
}
