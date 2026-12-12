import { jsx as _jsx } from "react/jsx-runtime";
import { OrchestratorProvider } from './OrchestratorProvider';
import { ReducedMotionProvider } from './ReducedMotionProvider';
import { ScenarioControllerProvider } from './ScenarioControllerProvider';
/**
 * AppProviders — composition root for every cross-cutting concern. Order:
 *
 *   ReducedMotionProvider        OS → store sync (UI prefs)
 *   OrchestratorProvider         Realtime bus → store cascade + ambient feed
 *   ScenarioControllerProvider   Single shared scenario player (used by
 *                                TopIntelligenceBar + ScenarioLauncher)
 */
export function AppProviders({ children }) {
    return (_jsx(ReducedMotionProvider, { children: _jsx(OrchestratorProvider, { ambient: true, children: _jsx(ScenarioControllerProvider, { children: children }) }) }));
}
