import type { ReactNode } from 'react';
interface AppProvidersProps {
    children: ReactNode;
}
/**
 * AppProviders — composition root for every cross-cutting concern. Order:
 *
 *   ReducedMotionProvider        OS → store sync (UI prefs)
 *   OrchestratorProvider         Realtime bus → store cascade + ambient feed
 *   ScenarioControllerProvider   Single shared scenario player (used by
 *                                TopIntelligenceBar + ScenarioLauncher)
 */
export declare function AppProviders({ children }: AppProvidersProps): import("react/jsx-runtime").JSX.Element;
export {};
