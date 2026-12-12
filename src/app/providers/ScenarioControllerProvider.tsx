import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createScenarioPlayer, type ScenarioPlayerController } from '@/realtime/adapters/ScenarioPlayer';
import { getScenario, defaultScenarioId } from '@/realtime/scenarios/registry';
import { useStore } from '@/state/store';
import { resetLiveOrchestrator } from '@/realtime/orchestrator/LiveOrchestrator';

/**
 * ScenarioControllerContext — single source of truth for scenario playback.
 *
 * Lifted above TopIntelligenceBar and ScenarioLauncher so both components
 * can call start(id) and stop() against the same underlying player without
 * prop-drilling or multiple player instances.
 */
interface ScenarioControllerCtx {
  /** Active scenario id currently loaded into the player */
  activeScenarioId: string;
  /** 0..1 playback progress */
  progress: number;
  /** Start a specific scenario (defaults to current selection) */
  start: (id?: string) => void;
  /** Stop current playback */
  stop: () => void;
}

const Ctx = createContext<ScenarioControllerCtx | null>(null);

export function useScenarioControllerCtx(): ScenarioControllerCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useScenarioControllerCtx must be used inside ScenarioControllerProvider');
  return ctx;
}

interface Props { children: ReactNode }

export function ScenarioControllerProvider({ children }: Props) {
  const [activeId, setActiveId] = useState<string>(defaultScenarioId);
  const [progress, setProgress] = useState(0);

  const playerRef   = useRef<ScenarioPlayerController | null>(null);
  const unsubRef    = useRef<(() => void) | null>(null);
  const completeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetAll            = useStore((s) => s.resetAll);
  const setScenarioState    = useStore((s) => s.setScenarioState);
  const setScenarioProgress = useStore((s) => s.setScenarioProgress);

  /** Stop playback and release every timer/subscription of the current run. */
  const teardown = useCallback(() => {
    if (completeRef.current) clearTimeout(completeRef.current);
    completeRef.current = null;
    unsubRef.current?.();
    unsubRef.current = null;
    playerRef.current?.stop();
    playerRef.current = null;
  }, []);

  // Release everything on unmount.
  useEffect(() => teardown, [teardown]);

  const start = useCallback((id?: string) => {
    const targetId = id ?? activeId;
    const scenario = getScenario(targetId);
    if (!scenario) return;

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

  const value = useMemo<ScenarioControllerCtx>(
    () => ({ activeScenarioId: activeId, progress, start, stop }),
    [activeId, progress, start, stop],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
