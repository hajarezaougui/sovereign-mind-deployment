import { callLlm } from './_lib/llm.js';
import { pdfToText } from './_lib/pdf.js';
import { arr, guard, json, num, str } from './_lib/http.js';

const MAX_B64 = 5_600_000; // ≈ 4 MB file (Vercel request limit is 4.5 MB)

const SYSTEM = `You are an investment-committee analyst for a holding group.
Analyse ONLY the document provided. Never invent figures, companies, sources or URLs.
If something is not in the document, use null for numbers, "Non précisé" for text, and mention it in "limitations".
Do NOT output sources unless they are explicitly cited in the document.
Write all text in the requested language. Reply with ONE JSON object:
{
 "agent1": {"secteur": string, "profil": string, "tailleMarcheGMDH": number|null, "croissanceAnnuellePct": number|null,
   "acteursPrincipaux": string[], "donneesFinancieres": {"caEstimeMDH": number|null, "rentabilitePct": number|null, "endettementMoyenPct": number|null},
   "risques": [{"risque": string, "probabilite": "haute"|"moyenne"|"faible", "detail": string}],
   "opportunites": string[], "contexteReglementaire": string, "perspectives3ans": string,
   "sources": [{"label": string, "url": string}]},
 "agent2": {"score": {"total": number 0-100, "justification": string, "sousScores": {"attractiviteFinanciere": 0-25, "risqueGlobal": 0-25, "alignementStrategique": 0-25, "contexteMacro": 0-25}},
   "recommandation": "Très attractif"|"Attractif"|"Neutre"|"Risqué"|"À éviter",
   "impactBilan": {"bilanAvantGMDH": number|null, "bilanApresGMDH": number|null, "variationPct": number|null, "ratioDetteAvantPct": number|null, "ratioDetteApresPct": number|null},
   "impactRentabilite": {"retourAnnuelMDH": number|null, "roiPct": number|null, "paybackAns": number|null},
   "risques": [{"risque": string, "probabilite": "haute"|"moyenne"|"faible", "impactMMDH": number|null, "mitigation": string}],
   "synergiesCDG": [{"entite": string, "synergie": string, "valeurMDH": number|null}],
   "concentrationsRisque": [{"type": string, "description": string, "niveau": "faible"|"moyen"|"élevé"}]},
 "limitations": string[]
}
For "synergiesCDG", use only entities from the provided "groupEntities" list.`;

const N = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const P = (v: unknown) => (['haute', 'moyenne', 'faible'].includes(String(v)) ? String(v) : 'moyenne');

function normalize(raw: any) {
  const a1 = raw?.agent1 ?? {}, a2 = raw?.agent2 ?? {}, f = a1.donneesFinancieres ?? {}, sc = a2.score ?? {};
  const ib = a2.impactBilan ?? {}, ir = a2.impactRentabilite ?? {}, ss = sc.sousScores ?? {};
  return {
    agent1: {
      secteur: str(a1.secteur, 200) || 'Non précisé', profil: str(a1.profil, 2000) || 'Non précisé',
      tailleMarcheGMDH: N(a1.tailleMarcheGMDH), croissanceAnnuellePct: N(a1.croissanceAnnuellePct),
      acteursPrincipaux: arr(a1.acteursPrincipaux, (x) => str(x, 80), 12),
      donneesFinancieres: { caEstimeMDH: N(f.caEstimeMDH), rentabilitePct: N(f.rentabilitePct), endettementMoyenPct: N(f.endettementMoyenPct) },
      risques: arr(a1.risques, (r) => ({ risque: str(r?.risque, 160), probabilite: P(r?.probabilite), detail: str(r?.detail, 400) })),
      opportunites: arr(a1.opportunites, (x) => str(x, 300), 10),
      contexteReglementaire: str(a1.contexteReglementaire, 1500) || 'Non précisé',
      perspectives3ans: str(a1.perspectives3ans, 1500) || 'Non précisé',
      sources: arr(a1.sources, (s) => ({ label: str(s?.label, 160), url: str(s?.url, 300) }), 8).filter((s) => /^https?:\/\//.test(s.url)),
    },
    agent2: {
      score: {
        total: Math.max(0, Math.min(100, num(sc.total))), justification: str(sc.justification, 1200),
        sousScores: {
          attractiviteFinanciere: num(ss.attractiviteFinanciere), risqueGlobal: num(ss.risqueGlobal),
          alignementStrategique: num(ss.alignementStrategique), contexteMacro: num(ss.contexteMacro),
        },
      },
      recommandation: ['Très attractif', 'Attractif', 'Neutre', 'Risqué', 'À éviter'].includes(a2.recommandation) ? a2.recommandation : 'Neutre',
      impactBilan: { bilanAvantGMDH: N(ib.bilanAvantGMDH), bilanApresGMDH: N(ib.bilanApresGMDH), variationPct: N(ib.variationPct), ratioDetteAvantPct: N(ib.ratioDetteAvantPct), ratioDetteApresPct: N(ib.ratioDetteApresPct) },
      impactRentabilite: { retourAnnuelMDH: N(ir.retourAnnuelMDH), roiPct: N(ir.roiPct), paybackAns: N(ir.paybackAns) },
      risques: arr(a2.risques, (r) => ({ risque: str(r?.risque, 160), probabilite: P(r?.probabilite), impactMMDH: N(r?.impactMMDH), mitigation: str(r?.mitigation, 400) })),
      synergiesCDG: arr(a2.synergiesCDG, (s) => ({ entite: str(s?.entite, 100), synergie: str(s?.synergie, 400), valeurMDH: N(s?.valeurMDH) })),
      concentrationsRisque: arr(a2.concentrationsRisque, (c) => ({ type: str(c?.type, 60), description: str(c?.description, 400), niveau: ['faible', 'moyen', 'élevé'].includes(c?.niveau) ? c.niveau : 'moyen' })),
    },
    limitations: arr(raw?.limitations, (x) => str(x, 300), 10),
  };
}

export async function POST(req: Request): Promise<Response> {
  const g = await guard(req, 'investment', 5);
  if (g instanceof Response) return g;
  const { body } = g;

  const isPdf = body.encoding === 'base64' && body.mimeType === 'application/pdf';
  const data = typeof body.data === 'string' ? body.data : '';
  if (!data) return json({ error: 'file_required' }, 400);
  if (data.length > MAX_B64) return json({ error: 'file_too_large' }, 413);
  if (!isPdf && body.encoding !== 'text') return json({ error: 'unsupported_file_type' }, 415);

  const groupEntities = arr(body.groupEntities, (x) => str(x, 100), 40).filter(Boolean);
  const payload = JSON.stringify({ language: body.language === 'en' ? 'English' : 'French', groupEntities, fileName: str(body.fileName, 120) });
  const prompt = isPdf ? `Context: ${payload}\nAnalyse the attached PDF dossier.` : `Context: ${payload}\nDocument text:\n"""\n${data.slice(0, 120_000)}\n"""`;

  try {
    const r = await callLlm(SYSTEM, prompt, {
      attachment: isPdf ? { mimeType: 'application/pdf', base64: data } : undefined,
      // Used when Gemini is unavailable: other providers get the PDF's extracted text.
      textFallback: isPdf ? async () => {
        const t = await pdfToText(data);
        if (t.length < 200) throw new Error('PDF has no readable text (scanned?): only Gemini can read it');
        return `Context: ${payload}\nDocument text:\n\"\"\"\n${t.slice(0, 120_000)}\n\"\"\"`;
      } : undefined,
      timeoutMs: 35_000, budgetMs: 55_000, maxTokens: 8192,
    });
    return json({ provider: r.provider, model: r.model, generatedByAI: true, ...normalize(JSON.parse(r.text)) });
  } catch (e) {
    return json({ error: 'llm_unavailable', detail: e instanceof Error ? e.message.slice(0, 700) : undefined }, 502);
  }
}
