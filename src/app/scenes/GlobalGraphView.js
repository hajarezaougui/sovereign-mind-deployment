import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { HoldingGraph } from '@/features/holding-graph/HoldingGraph';
import { GraphLegend } from '@/app/layout/GraphLegend';
import { GraphModeToggle } from '@/app/layout/GraphModeToggle';
import { EntityDetailCard } from '@/app/layout/EntityDetailCard';
import { ScenarioLauncher } from '@/app/layout/ScenarioLauncher';
import { useStore } from '@/state/store';
export function GlobalGraphView() {
    const isRunning = useStore((s) => s.scenarioStatus === 'running');
    return (_jsxs("div", { className: "flex-1 relative min-h-0 bg-surface", children: [_jsx("div", { className: "graph-canvas-ambient" }), isRunning && _jsx("div", { className: "graph-scan-beam" }), _jsx(GraphLegend, {}), _jsx(GraphModeToggle, {}), _jsx(ScenarioLauncher, { className: "absolute top-[88px] left-4" }), _jsx(HoldingGraph, {}), _jsx(EntityDetailCard, {})] }));
}
