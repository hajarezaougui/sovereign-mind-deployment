import { callLlm } from './_lib/llm.js';
import { arr, guard, json, num, str } from './_lib/http.js';

const SYSTEM = `You are a regulatory-impact analyst for a financial holding group.
Analyse ONLY the regulatory text provided. Do not invent articles, dates, amounts or obligations.
If the text is too short to support a point, say so briefly. Estimate amounts only if the text supports it, else use null.
"groupEntities" lists the group's entities: only mention those.
Write in French. Reply with ONE JSON object:
{"resume": string, "type_impact": "Direct"|"Indirect"|"Neutre", "urgence": "Immédiate"|"Court terme"|"Moyen terme"|"Long terme",
 "entites_impactees": [{"entite": string, "impact": string, "niveau": "élevé"|"moyen"|"faible"}],
 "impact_financier": {"description": string, "estimation_mdh": number|null, "sens": "positif"|"négatif"|"neutre"},
 "impact_operationnel": string, "impact_conformite": string,
 "risques": [{"risque": string, "probabilite": "haute"|"moyenne"|"faible", "detail": string}],
 "opportunites": string[],
 "recommandations": [{"priorite": "Urgente"|"Haute"|"Moyenne"|"Faible", "action": string, "responsable": string, "delai": string, "detail": string}],
 "limitations": string[]}`;

const pick = (v: unknown, ok: string[], d: string) => (ok.includes(String(v)) ? String(v) : d);

export async function POST(req: Request): Promise<Response> {
  const g = await guard(req, 'regulation', 10);
  if (g instanceof Response) return g;
  const { body } = g;
  const text = str(body.text, 60_000), title = str(body.title, 300);
  if (!title && !text) return json({ error: 'text_required' }, 400);
  const groupEntities = arr(body.groupEntities, (x) => str(x, 100), 40).filter(Boolean);

  try {
    const r = await callLlm(SYSTEM, JSON.stringify({ title, type: str(body.type, 40), source: str(body.source, 60), date: str(body.date, 40), text, groupEntities }), { maxTokens: 4096 });
    const a = JSON.parse(r.text);
    const f = a.impact_financier ?? {};
    return json({
      provider: r.provider, model: r.model, generatedByAI: true,
      analysis: {
        resume: str(a.resume, 1500), type_impact: pick(a.type_impact, ['Direct', 'Indirect', 'Neutre'], 'Neutre'),
        urgence: pick(a.urgence, ['Immédiate', 'Court terme', 'Moyen terme', 'Long terme'], 'Moyen terme'),
        entites_impactees: arr(a.entites_impactees, (e) => ({ entite: str(e?.entite, 100), impact: str(e?.impact, 400), niveau: pick(e?.niveau, ['élevé', 'moyen', 'faible'], 'moyen') })),
        impact_financier: { description: str(f.description, 600), estimation_mdh: typeof f.estimation_mdh === 'number' ? f.estimation_mdh : null, sens: pick(f.sens, ['positif', 'négatif', 'neutre'], 'neutre') },
        impact_operationnel: str(a.impact_operationnel, 800), impact_conformite: str(a.impact_conformite, 800),
        risques: arr(a.risques, (x) => ({ risque: str(x?.risque, 160), probabilite: pick(x?.probabilite, ['haute', 'moyenne', 'faible'], 'moyenne'), detail: str(x?.detail, 400) })),
        opportunites: arr(a.opportunites, (x) => str(x, 300), 8),
        recommandations: arr(a.recommandations, (x) => ({ priorite: pick(x?.priorite, ['Urgente', 'Haute', 'Moyenne', 'Faible'], 'Moyenne'), action: str(x?.action, 300), responsable: str(x?.responsable, 80), delai: str(x?.delai, 60), detail: str(x?.detail, 500) })),
        limitations: arr(a.limitations, (x) => str(x, 300), 6),
      },
    });
  } catch (e) {
    return json({ error: 'llm_unavailable', detail: e instanceof Error ? e.message.slice(0, 400) : undefined }, 502);
  }
}
