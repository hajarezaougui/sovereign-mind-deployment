import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { TopIntelligenceBar } from './TopIntelligenceBar';
import { Sidebar } from './Sidebar';
import { SceneRouter } from '@/app/router/SceneRouter';
import { SystemToast } from '@/features/notifications/SystemToast';
/**
 * Cockpit — top-level MVP frame.
 *
 *   ┌──────────────────────────────────────────────┐
 *   │ TopIntelligenceBar                            │
 *   ├────────────┬─────────────────────────────────┤
 *   │ Sidebar    │ SceneRouter (graph | analysis)   │
 *   └────────────┴─────────────────────────────────┘
 *
 * SystemToast renders transient AI notifications (non-intrusive).
 */
export function Cockpit() {
    return (_jsxs("div", { className: "h-screen w-full max-w-full flex flex-col bg-canvas overflow-hidden", children: [_jsx(TopIntelligenceBar, {}), _jsxs("div", { className: "flex-1 flex min-h-0", children: [_jsx(Sidebar, {}), _jsx("main", { className: "flex-1 flex flex-col min-w-0 overflow-hidden", children: _jsx(SceneRouter, {}) })] }), _jsx(SystemToast, {})] }));
}
