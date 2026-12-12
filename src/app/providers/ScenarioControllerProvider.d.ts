import { type ReactNode } from 'react';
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
export declare function useScenarioControllerCtx(): ScenarioControllerCtx;
interface Props {
    children: ReactNode;
}
export declare function ScenarioControllerProvider({ children }: Props): import("react/jsx-runtime").JSX.Element;
export {};
