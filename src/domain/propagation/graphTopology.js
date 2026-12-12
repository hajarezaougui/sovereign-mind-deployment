import { entities } from '@/mock/entities';
/**
 * Pure helpers for navigating the holding topology. Kept independent of any
 * React/state code — testable in isolation and reusable across the
 * propagation engine, exposure analytics, and future ML pipelines.
 */
const byId = new Map(entities.map((e) => [e.id, e]));
const childrenIndex = new Map();
entities.forEach((e) => {
    if (!e.parentId)
        return;
    const arr = childrenIndex.get(e.parentId) ?? [];
    arr.push(e.id);
    childrenIndex.set(e.parentId, arr);
});
export function getEntity(id) {
    return byId.get(id);
}
export function getChildren(parentId) {
    return (childrenIndex.get(parentId) ?? []).map((id) => byId.get(id)).filter(Boolean);
}
export function getDescendants(rootId) {
    const out = [];
    const queue = [rootId];
    while (queue.length) {
        const id = queue.shift();
        const kids = childrenIndex.get(id) ?? [];
        kids.forEach((kid) => {
            const k = byId.get(kid);
            if (k) {
                out.push(k);
                queue.push(kid);
            }
        });
    }
    return out;
}
/** BFS — returns Map<entityId, distanceFromRoot>. Edges are owner→child. */
export function bfsDistances(rootId) {
    const dist = new Map();
    dist.set(rootId, 0);
    const queue = [rootId];
    while (queue.length) {
        const id = queue.shift();
        const d = dist.get(id);
        (childrenIndex.get(id) ?? []).forEach((child) => {
            if (!dist.has(child)) {
                dist.set(child, d + 1);
                queue.push(child);
            }
        });
    }
    return dist;
}
/**
 * Resolve the "entry node" for an event — the entity which most closely
 * matches the event's sector. Falls back to the holding root if no match.
 */
export function resolveEntryNode(sector) {
    if (sector) {
        const direct = entities.find((e) => e.level === 1 && e.sector === sector);
        if (direct)
            return direct;
    }
    return entities.find((e) => e.level === 0);
}
