import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { postAi } from '@/services/aiClient';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useStore } from '@/state/store';
import { entities } from '@/mock/entities';
import { useI18n } from '@/i18n';
/** Sends the current simulation state to /api/reasoning and shows the model's answer. */
export function AiAnalysisCard() {
    const { language: lang } = useI18n();
    const events = useStore((s) => s.events);
    const impacted = useStore((s) => s.impactedEntities);
    const [state, setState] = useState('idle');
    const [error, setError] = useState('');
    const [result, setResult] = useState(null);
    async function run() {
        setState('loading');
        setError('');
        setResult(null);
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
        }
        catch (e) {
            setError(e instanceof Error ? e.message : 'Request failed');
            setState('error');
        }
    }
    const r = result?.reasoning;
    return (_jsxs("div", { className: "space-y-3", children: [_jsxs("div", { className: "flex items-center justify-between gap-3", children: [_jsxs("div", { children: [_jsx("div", { className: "text-[13px] font-semibold text-ink-primary", children: "Real AI analysis" }), _jsx("div", { className: "text-[11px] text-ink-tertiary", children: "Sends the current simulated events to the AI model. Output is AI-generated: verify it." })] }), _jsxs("button", { onClick: run, disabled: state === 'loading', className: "inline-flex items-center gap-1.5 h-8 px-3 rounded-sm bg-accent-intel text-white text-[12px] font-medium disabled:opacity-60", children: [_jsx(Sparkles, { size: 12 }), " ", state === 'loading' ? 'Analysingâ€¦' : 'Analyse with AI'] })] }), state === 'error' && _jsx("p", { role: "alert", className: "text-[12px] text-sev-critical", children: error }), result && r && (_jsxs("div", { className: "rounded-md border border-hairline bg-surface-2 p-3 text-[12px] text-ink-secondary space-y-2", children: [_jsxs("div", { className: "text-[10.5px] font-mono text-ink-tertiary", children: ["AI-generated \u00C2\u00B7 ", result.provider, " \u00C2\u00B7 ", result.model, typeof r.confidence === 'number' && ` Â· confidence ${(r.confidence * 100).toFixed(0)}%`] }), r.situation && _jsx("p", { className: "text-ink-primary", children: r.situation }), r.signals?.length ? _jsx("ul", { className: "list-disc pl-4", children: r.signals.map((s, i) => _jsx("li", { children: s }, i)) }) : null, r.causalPath?.length ? (_jsx("ul", { className: "space-y-0.5", children: r.causalPath.map((c, i) => _jsxs("li", { children: [_jsx("b", { children: c.from }), " \u00E2\u2020\u2019 ", _jsx("b", { children: c.to }), ": ", c.mechanism] }, i)) })) : null, r.recommendations?.length ? (_jsx("ul", { className: "space-y-1", children: r.recommendations.map((c, i) => (_jsxs("li", { children: [_jsxs("b", { children: ["[", c.priority, "] ", c.title] }), c.rationale ? ` â€” ${c.rationale}` : ''] }, i))) })) : null, r.limitations?.length ? _jsxs("p", { className: "text-ink-tertiary", children: ["Limitations: ", r.limitations.join(' Â· ')] }) : null] }))] }));
}
