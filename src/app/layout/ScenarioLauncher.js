import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Play, RotateCcw, Square } from 'lucide-react';
import { GlassPanel } from '@/design-system/primitives/GlassPanel';
import { Button } from '@/design-system/primitives/Button';
import { useScenarioControllerCtx } from '@/app/providers/ScenarioControllerProvider';
import { scenarioList, getScenario } from '@/realtime/scenarios/registry';
import { useStore } from '@/state/store';
import { useI18n } from '@/i18n';
/**
 * ScenarioLauncher — choose any of the scripted scenarios, run it, replay it
 * or stop it. All scenarios are fictional simulations.
 */
export function ScenarioLauncher({ className = '' }) {
    const { t } = useI18n();
    const { activeScenarioId, progress, start, stop } = useScenarioControllerCtx();
    const status = useStore((s) => s.scenarioStatus);
    const [selected, setSelected] = useState(activeScenarioId);
    const running = status === 'running';
    const hasRun = status === 'complete' || (running && progress > 0);
    const scenario = getScenario(selected);
    return (_jsxs(GlassPanel, { className: `p-3 w-[264px] z-10 ${className}`, children: [_jsx("div", { className: "text-[12px] font-semibold text-ink-primary leading-tight", children: t('graph.triggers') }), _jsx("div", { className: "text-[10.5px] text-ink-tertiary mb-2", children: t('graph.triggersSub') }), _jsx("label", { className: "sr-only", htmlFor: "scenario-select", children: t('graph.triggers') }), _jsx("select", { id: "scenario-select", value: selected, disabled: running, onChange: (e) => setSelected(e.target.value), className: "w-full h-8 rounded-sm border border-hairline bg-surface px-2 text-[12px] text-ink-primary focus-visible:outline-none focus-visible:shadow-focus disabled:opacity-60", children: scenarioList.map((s) => (_jsx("option", { value: s.id, children: s.name }, s.id))) }), scenario && (_jsx("p", { className: "mt-2 text-[10.5px] leading-snug text-ink-secondary", children: scenario.impactSummary ?? scenario.description })), _jsx("div", { className: "mt-2.5 flex items-center gap-2", children: running ? (_jsxs(Button, { size: "sm", variant: "secondary", onClick: stop, className: "flex-1", children: [_jsx(Square, { size: 11 }), " ", t('topbar.stop')] })) : (_jsxs(Button, { size: "sm", variant: "intel", onClick: () => start(selected), className: "flex-1", children: [hasRun ? _jsx(RotateCcw, { size: 11 }) : _jsx(Play, { size: 11 }), hasRun ? t('graph.replay') : t('topbar.runDemo')] })) }), _jsx("div", { className: "mt-2.5 h-0.5 rounded-full bg-surface-2 overflow-hidden", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(progress * 100), children: _jsx("div", { className: "h-full bg-accent-intel transition-[width] duration-200", style: { width: `${Math.round(progress * 100)}%` } }) }), _jsx("div", { className: "mt-1 text-[10px] text-ink-tertiary", children: t('topbar.simBadge') })] }));
}
