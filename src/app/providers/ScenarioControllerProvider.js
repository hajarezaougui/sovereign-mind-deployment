import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, } from 'react';
import { createScenarioPlayer } from '@/realtime/adapters/ScenarioPlayer';
import { getScenario, defaultScenarioId } from '@/realtime/scenarios/registry';
import { useStore } from '@/state/store';
import { resetLiveOrchestrator } from '@/realtime/orchestrator/LiveOrchestrator';
const Ctx = createContext(null);
export function useScenarioControllerCtx() {
    const ctx = useContext(Ctx);
    if (!ctx)
        throw new Error('useScenarioControllerCtx must be used inside ScenarioControllerProvider');
    return ctx;
}
export function ScenarioControllerProvider({ children }) {
    const [activeId, setActiveId] = useState(defaultScenarioId);
    const [progress, setProgress] = useState(0);
    const playerRef = useRef(null);
    const unsubRef = useRef(null);
    const completeRef = useRef(null);
    const resetAll = useStore((s) => s.resetAll);
    const setScenarioState = useStore((s) => s.setScenarioState);
    const setScenarioProgress = useStore((s) => s.setScenarioProgress);
    /** Stop playback and release every timer/subscription of the current run. */
    const teardown = useCallback(() => {
        if (completeRef.current)
            clearTimeout(completeRef.current);
        completeRef.current = null;
        unsubRef.current?.();
        unsubRef.current = null;
        playerRef.current?.stop();
        playerRef.current = null;
    }, []);
    // Release everything on unmount.
    useEffect(() => teardown, [teardown]);
    const start = useCallback((id) => {
        const targetId = id ?? activeId;
        const scenario = getScenario(targetId);
        if (!scenario)
            return;
        // Always start from a fresh player: guarantees a clean replay and avoids
        // the old player (and its timers) leaking into the new run.
        teardown();
        resetLiveOrchestrator();
        resetAll();
        const player = createScenarioPlayer(scenario);
        unsubRef.current = player.subscribeProgress((p) => {
            setProgress(p);
            setScenarioProgress(p);
        });
        playerRef.current = player;
        setActiveId(targetId);
        setProgress(0);
        setScenarioState(targetId, 'running');
        player.start();
        completeRef.current = setTimeout(() => {
            completeRef.current = null;
            setProgress(1);
            setScenarioState(targetId, 'complete');
        }, scenario.durationMs + 400);
    }, [activeId, teardown, resetAll, setScenarioState, setScenarioProgress]);
    const stop = useCallback(() => {
        teardown();
        resetLiveOrchestrator();
        setScenarioState(null, 'idle');
        setProgress(0);
    }, [teardown, setScenarioState]);
    const value = useMemo(() => ({ activeScenarioId: activeId, progress, start, stop }), [activeId, progress, start, stop]);
    return _jsx(Ctx.Provider, { value: value, children: children });
}
