import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { useEffect } from 'react';
import { installLiveOrchestrator } from '@/realtime/orchestrator/LiveOrchestrator';
import { useAmbientGenerator } from '@/hooks/useAmbientGenerator';
/**
 * OrchestratorProvider — installs the live orchestrator at the top of the
 * tree. The orchestrator owns the lifecycle of: realtime bus subscription,
 * propagation synthesis, reasoning synthesis, recommendation synthesis,
 * and KPI side-effects.
 *
 * Replaces the Phase-1 ad-hoc RealtimeProvider.
 */
export function OrchestratorProvider({ ambient = true, children }) {
    // Install once at mount; clean up on unmount.
    useEffect(() => {
        const uninstall = installLiveOrchestrator();
        return uninstall;
    }, []);
    // Optional ambient signal generator
    useAmbientGenerator(ambient);
    return _jsx(_Fragment, { children: children });
}
