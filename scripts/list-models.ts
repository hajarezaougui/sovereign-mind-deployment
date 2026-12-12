/** Lists model names your keys can actually use:  npm run list:models */
import { getKey } from '../api/_lib/llm';

async function show(title: string, url: string, headers: Record<string, string>, pick: (d: any) => string[]) {
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) { console.log(`${title}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`); return; }
    console.log(`${title}:\n  ` + pick(await res.json()).join('\n  ') + '\n');
  } catch (e) { console.log(`${title}: ${e instanceof Error ? e.message : e}`); }
}
const g = getKey('GEMINI_API_KEY'), o = getKey('OPENROUTER_API_KEY'), m = getKey('MISTRAL_API_KEY'), q = getKey('GROQ_API_KEY');
if (g) await show('Gemini (name without "models/")', 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { 'x-goog-api-key': g },
  (d) => (d.models ?? []).filter((x: any) => x.supportedGenerationMethods?.includes('generateContent')).map((x: any) => x.name));
if (o) await show('OpenRouter (free models)', 'https://openrouter.ai/api/v1/models', { Authorization: `Bearer ${o}` },
  (d) => (d.data ?? []).map((x: any) => x.id).filter((id: string) => id.endsWith(':free')));
if (m) await show('Mistral', 'https://api.mistral.ai/v1/models', { Authorization: `Bearer ${m}` }, (d) => (d.data ?? []).map((x: any) => x.id));
if (q) await show('Groq', 'https://api.groq.com/openai/v1/models', { Authorization: `Bearer ${q}` }, (d) => (d.data ?? []).map((x: any) => x.id));
if (!g && !o && !m && !q) console.log('No key set in .env.local');
