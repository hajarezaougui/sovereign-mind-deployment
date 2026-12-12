import { postAi } from '@/services/aiClient';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useStore } from '@/state/store';
import { entities } from '@/mock/entities';
import { useI18n } from '@/i18n';
interface AiResult {
  provider: string;
  model: string;
  reasoning: {
    situation?: string;
    signals?: string[];
    causalPath?: { from: string; to: string; mechanism: string }[];
    recommendations?: { title: string; rationale?: string; priority?: string }[];
    confidence?: number;
    limitations?: string[];
  };
}

/** Sends the current simulation state to /api/reasoning and shows the model's answer. */
export function AiAnalysisCard() {
  const { language: lang } = useI18n();
  const events = useStore((s) => s.events);
  const impacted = useStore((s) => s.impactedEntities);
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState<AiResult | null>(null);

  async function run() {
    setState('loading'); setError(''); setResult(null);
    try {
      const data = await postAi('/api/reasoning', {
        language: lang,
        entities: entities.map((e) => ({
          id: e.id,
          name: e.name,
          sector: e.sector,
          riskScore: impacted[e.id]?.weight ?? 0,
        })),
        events: events.slice(0, 8).map((e) => ({
          headline: e.headline,
          source: e.source,
          severity: e.severity,
        })),
      });
      setResult(data);
      setState('idle');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Request failed'); setState('error');
    }
  }

  const r = result?.reasoning;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[13px] font-semibold text-ink-primary">Real AI analysis</div>
          <div className="text-[11px] text-ink-tertiary">Sends the current simulated events to the AI model. Output is AI-generated: verify it.</div>
        </div>
        <button
          onClick={run}
          disabled={state === 'loading'}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-sm bg-accent-intel text-white text-[12px] font-medium disabled:opacity-60"
        >
          <Sparkles size={12} /> {state === 'loading' ? 'Analysingâ€¦' : 'Analyse with AI'}
        </button>
      </div>
      {state === 'error' && <p role="alert" className="text-[12px] text-sev-critical">{error}</p>}
      {result && r && (
        <div className="rounded-md border border-hairline bg-surface-2 p-3 text-[12px] text-ink-secondary space-y-2">
          <div className="text-[10.5px] font-mono text-ink-tertiary">
            AI-generated Â· {result.provider} Â· {result.model}
            {typeof r.confidence === 'number' && ` Â· confidence ${(r.confidence * 100).toFixed(0)}%`}
          </div>
          {r.situation && <p className="text-ink-primary">{r.situation}</p>}
          {r.signals?.length ? <ul className="list-disc pl-4">{r.signals.map((s, i) => <li key={i}>{s}</li>)}</ul> : null}
          {r.causalPath?.length ? (
            <ul className="space-y-0.5">{r.causalPath.map((c, i) => <li key={i}><b>{c.from}</b> â†’ <b>{c.to}</b>: {c.mechanism}</li>)}</ul>
          ) : null}
          {r.recommendations?.length ? (
            <ul className="space-y-1">{r.recommendations.map((c, i) => (
              <li key={i}><b>[{c.priority}] {c.title}</b>{c.rationale ? ` â€” ${c.rationale}` : ''}</li>
            ))}</ul>
          ) : null}
          {r.limitations?.length ? <p className="text-ink-tertiary">Limitations: {r.limitations.join(' Â· ')}</p> : null}
        </div>
      )}
    </div>
  );
}


