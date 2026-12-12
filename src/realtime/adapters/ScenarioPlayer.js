import { bus } from '../RealtimeBus';
/**
 * ScenarioPlayer — typed, cancellable player for a single `ScenarioDefinition`.
 * Replaces the old MockAdapter, which was bound to the OPEC scenario. The
 * new player is scenario-agnostic and emits all beats over the realtime bus
 * with original offset timing.
 */
export function createScenarioPlayer(scenario) {
    const timers = [];
    let running = false;
    let startedAt = 0;
    let progressCallbacks = [];
    let progressRaf = null;
    const emitProgress = () => {
        if (!running)
            return;
        const elapsed = Date.now() - startedAt;
        const p = Math.min(1, elapsed / scenario.durationMs);
        progressCallbacks.forEach((cb) => cb(p));
        if (p < 1) {
            progressRaf = requestAnimationFrame(emitProgress);
        }
        else {
            progressRaf = null;
        }
    };
    const stop = () => {
        timers.forEach((t) => clearTimeout(t));
        timers.length = 0;
        running = false;
        if (progressRaf)
            cancelAnimationFrame(progressRaf);
        progressRaf = null;
    };
    const start = () => {
        if (running)
            return;
        running = true;
        startedAt = Date.now();
        bus.emit({ type: 'system', payload: { message: `Scenario started: ${scenario.name}` } });
        scenario.beats.forEach((beat) => {
            const timer = setTimeout(() => {
                if (!running)
                    return;
                switch (beat.type) {
                    case 'event':
                        bus.emit({ type: 'event', payload: beat.payload });
                        break;
                    case 'reasoning':
                        bus.emit({ type: 'reasoning', payload: beat.payload });
                        break;
                    case 'recommendation':
                        bus.emit({ type: 'recommendation', payload: beat.payload });
                        break;
                    case 'propagation':
                        bus.emit({ type: 'propagation', payload: beat.payload });
                        break;
                }
            }, beat.offsetMs);
            timers.push(timer);
        });
        const endTimer = setTimeout(() => {
            bus.emit({ type: 'system', payload: { message: 'Scenario complete' } });
            running = false;
        }, scenario.durationMs + 200);
        timers.push(endTimer);
        progressRaf = requestAnimationFrame(emitProgress);
    };
    return {
        scenario,
        start,
        stop,
        isRunning: () => running,
        getProgress: () => (running ? Math.min(1, (Date.now() - startedAt) / scenario.durationMs) : 0),
        subscribeProgress: (cb) => {
            progressCallbacks.push(cb);
            return () => {
                progressCallbacks = progressCallbacks.filter((c) => c !== cb);
            };
        },
    };
}
