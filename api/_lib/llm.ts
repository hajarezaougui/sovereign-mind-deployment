/**
 * Multi-provider LLM layer with automatic fallback.
 *
 * Default order: Gemini (several models) → OpenRouter (free models) → Mistral → Groq.
 * Only providers that have an API key are used. Keys are read from server-side
 * environment variables only.
 *
 * - Gemini reads PDFs natively (also scanned ones).
 * - Other providers are text-only: for a PDF, the caller supplies `textFallback`
 *   (extracted PDF text), which is used when a non-Gemini provider is reached.
 * - Model names change often: refused names (404) trigger discovery of an available model.
 */
export interface LlmOptions {
  attachment?: { mimeType: string; base64: string };
  /** Builds a text-only prompt for providers that cannot read the attachment. */
  textFallback?: () => Promise<string>;
  /** Max time for one provider request (ms). */
  timeoutMs?: number;
  /** Max total time across all providers (ms). */
  budgetMs?: number;
  maxTokens?: number;
}
export interface LlmResult { provider: string; model: string; text: string }

const GEMINI_DEFAULT = 'gemini-3.5-flash-lite';
const DEFAULT_ORDER = 'gemini,openrouter,mistral,groq';

class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

/** Returns the env value, treating PASTE_… placeholders as "not set". */
export function getKey(name: string): string | undefined {
  const v = (process.env[name] || '').trim();
  return v && !v.toUpperCase().startsWith('PASTE_') ? v : undefined;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function request(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try { return await fetch(url, { ...init, signal: ctrl.signal }); } finally { clearTimeout(t); }
}

async function fail(res: Response, label: string): Promise<never> {
  throw new HttpError(res.status, `${label} ${res.status}: ${(await res.text()).slice(0, 220)}`);
}

/** Pulls the JSON object out of a model answer (handles ```json fences and extra prose). */
function cleanJson(text: string): string {
  const t = text.replace(/```(?:json)?/gi, '').trim();
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  const slice = a >= 0 && b > a ? t.slice(a, b + 1) : t;
  JSON.parse(slice); // throws if invalid, so the next provider is tried
  return slice;
}

interface Ctx { system: string; user: string; o: LlmOptions; deadline: number }

function timeLeft(c: Ctx): number {
  const left = c.deadline - Date.now();
  if (left < 3000) throw new Error('time budget exhausted');
  return Math.min(c.o.timeoutMs ?? 25_000, left);
}

// ── Gemini ────────────────────────────────────────────────────────────────
let geminiPool: string[] | undefined;

async function discoverGemini(key: string, c: Ctx): Promise<string[]> {
  if (geminiPool) return geminiPool;
  const res = await request('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': key } }, timeLeft(c));
  if (!res.ok) return [];
  const names: string[] = ((await res.json()).models ?? [])
    .filter((m: { supportedGenerationMethods?: string[] }) => m.supportedGenerationMethods?.includes('generateContent'))
    .map((m: { name: string }) => m.name.replace(/^models\//, ''))
    .filter((n: string) => /^gemini-/.test(n) && !/tts|image|embed|live|audio|robotics|computer|custom|vision/.test(n));
  const desc = (xs: string[]) => xs.sort().reverse();
  geminiPool = [...desc(names.filter((n) => /flash-lite/.test(n))), ...desc(names.filter((n) => /flash/.test(n) && !/lite/.test(n)))].slice(0, 4);
  return geminiPool;
}

async function geminiOnce(key: string, model: string, c: Ctx): Promise<LlmResult> {
  const res = await request(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: c.system }] },
      contents: [{ role: 'user', parts: [
        ...(c.o.attachment ? [{ inlineData: { mimeType: c.o.attachment.mimeType, data: c.o.attachment.base64 } }] : []),
        { text: c.user },
      ] }],
      generationConfig: { temperature: 0.3, responseMimeType: 'application/json', maxOutputTokens: c.o.maxTokens ?? 4096 },
    }),
  }, timeLeft(c));
  if (!res.ok) await fail(res, `Gemini(${model})`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('') ?? '';
  if (!text) throw new Error(`Gemini(${model}) empty response`);
  return { provider: 'gemini', model, text: cleanJson(text) };
}

async function callGemini(c: Ctx): Promise<LlmResult> {
  const key = getKey('GEMINI_API_KEY')!;
  const primary = [getKey('GEMINI_MODEL') || GEMINI_DEFAULT, ...(getKey('GEMINI_FALLBACK_MODELS') || '').split(',').map((s) => s.trim()).filter(Boolean)];
  const tried = new Set<string>();
  const errors: string[] = [];

  const tryModel = async (model: string): Promise<LlmResult | undefined> => {
    tried.add(model);
    for (let attempt = 0; attempt < 2; attempt++) {
      try { return await geminiOnce(key, model, c); }
      catch (e) {
        errors.push(e instanceof Error ? e.message : String(e));
        const status = e instanceof HttpError ? e.status : 0;
        if ([400, 401, 403].includes(status)) throw e;        // key / request problem: other models will not help
        if ([500, 502, 503, 504].includes(status) && attempt === 0) { await sleep(1500); continue; } // transient: retry once
        return undefined;                                      // 404, 429, parse error…: next model
      }
    }
    return undefined;
  };

  for (const m of primary) { const r = await tryModel(m); if (r) return r; }
  for (const m of await discoverGemini(key, c)) { if (tried.has(m)) continue; const r = await tryModel(m); if (r) return r; }
  throw new Error(errors.slice(-3).join(' / '));
}

// ── OpenAI-compatible providers (OpenRouter, Mistral, Groq) ─────────────────
interface OaiCfg {
  name: string; base: string; keyEnv: string; modelEnv: string; defaultModel?: string;
  pick: (ids: string[]) => string | undefined;
  headers?: Record<string, string>;
}
const first = (ids: string[], res: RegExp[]) => { for (const re of res) { const h = ids.find((i) => re.test(i)); if (h) return h; } return ids[0]; };

const OAI: Record<string, OaiCfg> = {
  openrouter: {
    name: 'openrouter', base: 'https://openrouter.ai/api/v1', keyEnv: 'OPENROUTER_API_KEY', modelEnv: 'OPENROUTER_MODEL',
    pick: (ids) => first(ids.filter((i) => i.endsWith(':free') && !/vision|image|embed|audio/.test(i)), [/gpt-oss-120b/, /llama-3\.3-70b/, /qwen/, /deepseek/, /gemma/, /mistral/]),
    headers: { 'X-Title': 'Sovereign Mind' },
  },
  mistral: {
    name: 'mistral', base: 'https://api.mistral.ai/v1', keyEnv: 'MISTRAL_API_KEY', modelEnv: 'MISTRAL_MODEL', defaultModel: 'mistral-small-latest',
    pick: (ids) => first(ids.filter((i) => !/embed|moderation|ocr|codestral|voxtral/.test(i)), [/small.*latest/, /medium.*latest/, /large.*latest/, /small/]),
  },
  groq: {
    name: 'groq', base: 'https://api.groq.com/openai/v1', keyEnv: 'GROQ_API_KEY', modelEnv: 'GROQ_MODEL',
    pick: (ids) => first(ids.filter((i) => !/whisper|tts|guard|embed|distil|compound|orpheus|playai|safeguard|vision/.test(i)), [/gpt-oss-120b/, /llama-3\.3-70b/, /llama-4/, /qwen/, /gpt-oss/, /llama-3\.1/]),
  },
};
const picked: Record<string, string> = {};

async function callOai(cfg: OaiCfg, c: Ctx): Promise<LlmResult> {
  const key = getKey(cfg.keyEnv)!;
  let user = c.user;
  if (c.o.attachment) {
    if (!c.o.textFallback) throw new Error(`${cfg.name}: cannot read the attachment`);
    user = await c.o.textFallback(); // extracted PDF text
  }
  const auth = { Authorization: `Bearer ${key}`, ...(cfg.headers ?? {}) };
  const discover = async () => {
    const res = await request(`${cfg.base}/models`, { headers: auth }, timeLeft(c));
    if (!res.ok) return undefined;
    const d = await res.json();
    return cfg.pick((d.data ?? []).map((m: { id: string }) => m.id));
  };
  const send = async (model: string, jsonMode: boolean) => request(`${cfg.base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...auth },
    body: JSON.stringify({
      model, temperature: 0.3, max_tokens: c.o.maxTokens ?? 4096,
      ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
      messages: [{ role: 'system', content: c.system }, { role: 'user', content: user }],
    }),
  }, timeLeft(c));

  let model = picked[cfg.name] || getKey(cfg.modelEnv) || cfg.defaultModel || (await discover()) || '';
  if (!model) throw new Error(`${cfg.name}: no usable model for this key`);
  let res = await send(model, true);
  if (res.status === 400) res = await send(model, false);                       // model without JSON mode
  if (res.status === 404) {                                                      // stale model name
    const alt = await discover();
    if (alt && alt !== model) { model = alt; res = await send(model, true); if (res.status === 400) res = await send(model, false); }
  }
  if (!res.ok) await fail(res, `${cfg.name}(${model})`);
  picked[cfg.name] = model;
  const text = (await res.json())?.choices?.[0]?.message?.content ?? '';
  if (!text) throw new Error(`${cfg.name}(${model}) empty response`);
  return { provider: cfg.name, model, text: cleanJson(text) };
}

// ── Entry point ─────────────────────────────────────────────────────────────
export function configuredProviders(): string[] {
  const order = (process.env.LLM_PROVIDER_ORDER || DEFAULT_ORDER).split(',').map((s) => s.trim());
  return order.filter((p) => (p === 'gemini' ? getKey('GEMINI_API_KEY') : OAI[p] && getKey(OAI[p].keyEnv)));
}

export async function callLlm(system: string, user: string, o: LlmOptions = {}): Promise<LlmResult> {
  const c: Ctx = { system, user, o, deadline: Date.now() + (o.budgetMs ?? 55_000) };
  const providers = configuredProviders();
  if (!providers.length) throw new Error('No AI provider configured (set GEMINI_API_KEY, OPENROUTER_API_KEY, MISTRAL_API_KEY or GROQ_API_KEY)');
  const errors: string[] = [];
  for (const p of providers) {
    try { return p === 'gemini' ? await callGemini(c) : await callOai(OAI[p], c); }
    catch (e) { errors.push(`${p}: ${e instanceof Error ? e.message : String(e)}`); }
  }
  throw new Error(errors.join(' | '));
}
