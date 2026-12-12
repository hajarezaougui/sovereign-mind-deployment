import type { ReactNode } from 'react';
import { OrchestratorProvider } from './OrchestratorProvider';
import { ReducedMotionProvider } from './ReducedMotionProvider';
import { ScenarioControllerProvider } from './ScenarioControllerProvider';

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
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ReducedMotionProvider>
      <OrchestratorProvider ambient>
        <ScenarioControllerProvider>
          {children}
        </ScenarioControllerProvider>
      </OrchestratorProvider>
    </ReducedMotionProvider>
  );
}
