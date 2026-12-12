/**
 * LiveOrchestrator
 * ────────────────────────────────────────────────────────────────────────
 *
 * Single, app-level service that listens to the RealtimeBus and decides what
 * the platform should "do" in response to each message:
 *
 *   event       → push to store + (if not scripted) generate propagation,
 *                 reasoning, recommendations on the fly + adjust KPI offsets
 *   reasoning   → push to store (already produced upstream)
 *   recommend.  → push to store
 *   propagation → push to graph slice
 *   system      → expose system message
 *
 * The orchestrator is intentionally stateful inside its module closure (no
 * extra Zustand slice needed) and exposes a small `install` API used by the
 * provider tree. Events from scripted scenarios are typically followed by
 * their own `reasoning` and `recommendation` beats — when those arrive the
 * orchestrator treats the scripted path as authoritative and SKIPS its own
 * synthesis to avoid duplicate output.
 */
interface OrchestratorOptions {
    /** Delay before synthesising reasoning for ambient events (ms) */
    synthesisDelayMs?: number;
    /** Skip synthesis for events with these source labels (case-insensitive) */
    silentSources?: string[];
}
/**
 * Drops synthesis timers and scripted-event bookkeeping. Called when a
 * scenario is started or stopped so stale output from a previous run can
 * never land in a fresh one.
 */
export declare function resetLiveOrchestrator(): void;
export declare function installLiveOrchestrator(options?: OrchestratorOptions): () => void;
export {};
