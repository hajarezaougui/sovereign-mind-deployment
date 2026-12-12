import { useEffect, type ReactNode } from 'react';
import { installLiveOrchestrator } from '@/realtime/orchestrator/LiveOrchestrator';
import { useAmbientGenerator } from '@/hooks/useAmbientGenerator';

interface OrchestratorProviderProps {
  /** Run the always-on ambient generator alongside the orchestrator */
  ambient?: boolean;
  children: ReactNode;
}

/**
 * OrchestratorProvider — installs the live orchestrator at the top of the
 * tree. The orchestrator owns the lifecycle of: realtime bus subscription,
 * propagation synthesis, reasoning synthesis, recommendation synthesis,
 * and KPI side-effects.
 *
 * Replaces the Phase-1 ad-hoc RealtimeProvider.
 */
export function OrchestratorProvider({ ambient = true, children }: OrchestratorProviderProps) {
  // Install once at mount; clean up on unmount.
  useEffect(() => {
    const uninstall = installLiveOrchestrator();
    return uninstall;
  }, []);

  // Optional ambient signal generator
  useAmbientGenerator(ambient);

  return <>{children}</>;
}
