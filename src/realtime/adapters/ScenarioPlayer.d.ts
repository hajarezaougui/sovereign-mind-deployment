import type { ScenarioDefinition } from '../scenarios/types';
export interface ScenarioPlayerController {
    start: () => void;
    stop: () => void;
    isRunning: () => boolean;
    scenario: ScenarioDefinition;
    /** 0..1 progress, recomputed on tick */
    getProgress: () => number;
    /** Subscribe to progress updates (60Hz max) */
    subscribeProgress: (cb: (p: number) => void) => () => void;
}
/**
 * ScenarioPlayer — typed, cancellable player for a single `ScenarioDefinition`.
 * Replaces the old MockAdapter, which was bound to the OPEC scenario. The
 * new player is scenario-agnostic and emits all beats over the realtime bus
 * with original offset timing.
 */
export declare function createScenarioPlayer(scenario: ScenarioDefinition): ScenarioPlayerController;
