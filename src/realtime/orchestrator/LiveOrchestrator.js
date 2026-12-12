import { bus } from '@/realtime/RealtimeBus';
import { computePropagation } from '@/domain/propagation/propagationEngine';
import { generateReasoning } from '@/domain/reasoning/reasoningGenerator';
import { generateRecommendations } from '@/domain/recommendations/recommendationGenerator';
import { useStore } from '@/state/store';
const DEFAULTS = {
    synthesisDelayMs: 1400,
    silentSources: [],
};
/** Cancels pending synthesis from a previous run (set while installed). */
let resetImpl = () => { };
/**
 * Drops synthesis timers and scripted-event bookkeeping. Called when a
 * scenario is started or stopped so stale output from a previous run can
 * never land in a fresh one.
 */
export function resetLiveOrchestrator() {
    resetImpl();
}
export function installLiveOrchestrator(options = {}) {
    const opts = { ...DEFAULTS, ...options };
    // Track which events have already been "claimed" by a scripted reasoning so
    // the orchestrator does not double-emit a synthetic one.
    const scriptedEventIds = new Set();
    const pendingSynthesis = new Map();
    resetImpl = () => {
        pendingSynthesis.forEach((t) => clearTimeout(t));
        pendingSynthesis.clear();
        scriptedEventIds.clear();
    };
    const handle = (msg) => {
        switch (msg.type) {
            case 'event': {
                const evt = msg.payload;
                const store = useStore.getState();
                store.pushEvent(evt);
                applyKpiSideEffects(evt);
                // If the event arrives with a `triggersReasoningId` it is part of a
                // scripted bundle — wait for the script to deliver its reasoning.
                if (evt.triggersReasoningId) {
                    scriptedEventIds.add(evt.id);
                    return;
                }
                // Skip synthesis for sources flagged as ambient-only
                if (opts.silentSources.some((s) => s.toLowerCase() === evt.source.toLowerCase())) {
                    return;
                }
                // Only synthesise for meaningful severity — ambient `info` events
                // stay in the feed without triggering the full cascade.
                if (evt.severity === 'info')
                    return;
                scheduleSynthesis(evt);
                break;
            }
            case 'reasoning': {
                useStore.getState().pushReasoning(msg.payload);
                scriptedEventIds.add(msg.payload.eventId);
                // If we had a pending synthesis for that event, cancel it now —
                // scripted content takes priority.
                const pending = pendingSynthesis.get(msg.payload.eventId);
                if (pending) {
                    clearTimeout(pending);
                    pendingSynthesis.delete(msg.payload.eventId);
                }
                break;
            }
            case 'recommendation':
                useStore.getState().pushRecommendation(msg.payload);
                break;
            case 'propagation':
                useStore.getState().applyPropagation(msg.payload);
                break;
            case 'system':
                useStore.getState().setSystemMessage(msg.payload.message);
                break;
        }
    };
    const scheduleSynthesis = (evt) => {
        const t = setTimeout(() => {
            pendingSynthesis.delete(evt.id);
            if (scriptedEventIds.has(evt.id))
                return;
            // 1. Compute propagation
            const propagation = computePropagation(evt);
            // Apply only the cascading steps via the realtime bus so any UI not
            // wired to the store also gets a chance to react.
            bus.emit({ type: 'propagation', payload: propagation.steps });
            // 2. Generate reasoning
            const reasoning = generateReasoning(evt, propagation);
            bus.emit({ type: 'reasoning', payload: reasoning });
            // 3. Generate recommendations — only for elevated+ events
            if (evt.severity === 'elevated' || evt.severity === 'critical') {
                const recos = generateRecommendations(evt, reasoning);
                recos.forEach((r, i) => {
                    setTimeout(() => bus.emit({ type: 'recommendation', payload: r }), 600 + i * 700);
                });
            }
        }, opts.synthesisDelayMs);
        pendingSynthesis.set(evt.id, t);
    };
    const applyKpiSideEffects = (evt) => {
        const store = useStore.getState();
        if (evt.severity === 'critical' || evt.severity === 'elevated') {
            store.applyKpiOffset('activeThreats', 1);
            store.applyKpiOffset('exposureIndex', evt.severity === 'critical' ? 5 : 3.4);
        }
        else if (evt.severity === 'watch') {
            store.applyKpiOffset('activeThreats', 0.4);
            store.applyKpiOffset('exposureIndex', 1.2);
        }
        else {
            store.applyKpiOffset('opportunities', 0.2);
            store.applyKpiOffset('exposureIndex', 0.4);
        }
    };
    const unsubscribe = bus.subscribe(handle);
    return () => {
        unsubscribe();
        resetImpl();
        resetImpl = () => { };
    };
}
