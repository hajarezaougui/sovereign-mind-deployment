import { jsx as _jsx } from "react/jsx-runtime";
import { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/state/store';
import { transitions } from '@/design-system/tokens/motion';
// Each scene is its own chunk: the graph loads first, the heavier
// analysis and regulatory views are fetched on first visit.
const GlobalGraphView = lazy(() => import('@/app/scenes/GlobalGraphView').then((m) => ({ default: m.GlobalGraphView })));
const DashboardView = lazy(() => import('@/app/scenes/DashboardView').then((m) => ({ default: m.DashboardView })));
const AnalysisView = lazy(() => import('@/app/scenes/AnalysisView').then((m) => ({ default: m.AnalysisView })));
const VeilleReglementaire = lazy(
// @ts-ignore — plain JSX module without type declarations
() => import('@/pages/VeilleReglementaire').then((m) => ({ default: m.VeilleReglementaire })));
function SceneFallback() {
    return (_jsx("div", { role: "status", "aria-live": "polite", className: "flex-1 flex items-center justify-center text-[12px] text-ink-secondary", children: "Loading view\u2026" }));
}
function renderScene(id) {
    switch (id) {
        case 'graph': return _jsx(GlobalGraphView, {});
        case 'dashboard': return _jsx(DashboardView, {});
        case 'analysis': return _jsx(AnalysisView, {});
        case 'regulatory': return _jsx(VeilleReglementaire, {});
        default: {
            const _exhaustive = id;
            return _exhaustive;
        }
    }
}
export function SceneRouter() {
    const scene = useStore((s) => s.scene);
    return (_jsx(AnimatePresence, { mode: "wait", children: _jsx(motion.div, { initial: { opacity: 0, y: 4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: transitions.smoothShort, className: "flex-1 flex flex-col min-w-0 min-h-0", children: _jsx(Suspense, { fallback: _jsx(SceneFallback, {}), children: renderScene(scene) }) }, scene) }));
}
