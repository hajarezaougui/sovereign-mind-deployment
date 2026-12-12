/**
 * Real-AI smoke test (no Supabase needed).
 *   npm run test:ai
 * Reads GEMINI_API_KEY / GROQ_API_KEY from .env.local and sends sample data
 * through the same LLM layer the API uses.
 */
import { callLlm, configuredProviders } from '../api/_lib/llm';

// Optional: test one provider only, e.g.  npm run test:ai -- openrouter
if (process.argv[2]) process.env.LLM_PROVIDER_ORDER = process.argv[2];

const SYSTEM = `You are a strategic risk analyst assistant for holding groups.
Use ONLY the entities and events provided. Do not invent facts.
Reply with one JSON object: {"situation": string, "signals": string[], "recommendations": [{"title": string, "priority": "high"|"medium"|"low"}], "confidence": number, "limitations": string[]}`;

const input = {
  language: 'English',
  entities: [
    { id: 'h', name: 'Test Holding', sector: 'holding' },
    { id: 'b', name: 'Test Bank', sector: 'financial-services', riskScore: 0.4 },
    { id: 'i', name: 'Test Industrial', sector: 'industrial', riskScore: 0.6 },
  ],
  events: [{ headline: 'Oil price rises 12% after a supply cut', severity: 'elevated' }],
};

const active = configuredProviders();
if (!active.length) {
  console.error('No provider key found. Open .env.local and replace a PASTE_… value (GEMINI_API_KEY, OPENROUTER_API_KEY, MISTRAL_API_KEY or GROQ_API_KEY).');
  process.exit(1);
}
console.log('Providers tried, in order:', active.join(' → '));
try {
  const t0 = Date.now();
  const r = await callLlm(SYSTEM, JSON.stringify(input));
  console.log(`OK — provider: ${r.provider}, model: ${r.model}, ${Date.now() - t0} ms\n`);
  console.log(JSON.stringify(JSON.parse(r.text), null, 2));
} catch (e) {
  console.error('FAILED:', e instanceof Error ? e.message : e);
  console.error('Check the key, the model name (GEMINI_MODEL / GROQ_MODEL) and your quota.');
  process.exit(1);
}
