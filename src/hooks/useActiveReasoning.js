import { useMemo } from 'react';
import { useStore } from '@/state/store';
/**
 * useActiveReasoning — resolves the currently active reasoning object plus
 * convenient derivations (signals count, recommendations linked to it, etc.).
 * Centralised here so callers don't recompute selectors.
 */
export function useActiveReasoning() {
    const activeId = useStore((s) => s.activeReasoningId);
    const reasonings = useStore((s) => s.reasonings);
    const recommendations = useStore((s) => s.recommendations);
    const reasoning = useMemo(() => reasonings.find((r) => r.id === activeId) ?? reasonings[0] ?? null, [reasonings, activeId]);
    const linkedRecommendations = useMemo(() => {
        if (!reasoning)
            return [];
        return recommendations.filter((r) => r.reasoningId === reasoning.id);
    }, [reasoning, recommendations]);
    return { reasoning, linkedRecommendations, activeId };
}
