import { useMemo } from 'react';
import { buildAdjacency } from '../data/relationships';
import { entities } from '@/mock/entities';
/**
 * useGraphAdjacency — returns a memoised Map<id, Set<id>> covering BOTH:
 *  - ownership edges (derived from entities[].parentId)
 *  - relationship edges (declared in /data/relationships.ts)
 *
 * Used by the hover/select highlight system to dim non-related elements.
 */
export function useGraphAdjacency() {
    return useMemo(() => {
        const map = buildAdjacency();
        const add = (a, b) => {
            const s = map.get(a) ?? new Set();
            s.add(b);
            map.set(a, s);
        };
        entities.forEach((e) => {
            if (!e.parentId)
                return;
            add(e.parentId, e.id);
            add(e.id, e.parentId);
        });
        return map;
    }, []);
}
