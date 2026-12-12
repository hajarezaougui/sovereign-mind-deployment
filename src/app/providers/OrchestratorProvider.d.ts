import { type ReactNode } from 'react';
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
export declare function OrchestratorProvider({ ambient, children }: OrchestratorProviderProps): import("react/jsx-runtime").JSX.Element;
export {};
