import type { Entity } from '@/domain/models/types';
import { entities } from '@/mock/entities';
import { externalAnchors, type ExternalAnchor } from '../data/externalAnchors';

/**
 * Radial layout — three concentric belts around the holding:
 *
 *   Belt 0 : holding (centre)
 *   Belt 1 : level-1 subsidiaries, evenly spaced
 *   Belt 2 : level-2 sub-entities, clustered around their parent
 *   Belt 3 : external anchors (markets, risks, exposure clusters)
 *
 * Positions are absolute pixel coordinates expected by React Flow.
 */

export interface PositionedItem {
  id: string;
  position: { x: number; y: number };
  kind: 'entity' | 'anchor';
  entity?: Entity;
  anchor?: ExternalAnchor;
}

const CENTER = { x: 640, y: 440 };
const R_L1 = 320;
const R_L2 = 170;
const R_ANCHOR = 540;

export function computeRadialLayout(): PositionedItem[] {
  const out: PositionedItem[] = [];

  // Belt 0 — holding
  const holding = entities.find((e) => e.level === 0)!;
  out.push({ id: holding.id, position: CENTER, kind: 'entity', entity: holding });

  // Belt 1 — subsidiaries, fixed angular order so layout is deterministic
  const l1 = entities.filter((e) => e.level === 1);
  l1.forEach((e, i) => {
    const angle = (i / l1.length) * Math.PI * 2 - Math.PI / 2;
    out.push({
      id: e.id,
      kind: 'entity',
      entity: e,
      position: {
        x: CENTER.x + Math.cos(angle) * R_L1,
        y: CENTER.y + Math.sin(angle) * R_L1,
      },
    });
  });

  // Belt 2 — sub-entities outward from their parent
  const l2 = entities.filter((e) => e.level === 2);
  const byParent = new Map<string, Entity[]>();
  l2.forEach((e) => {
    const arr = byParent.get(e.parentId!) ?? [];
    arr.push(e);
    byParent.set(e.parentId!, arr);
  });

  byParent.forEach((siblings, parentId) => {
    const parentNode = out.find((n) => n.id === parentId)!;
    const dx = parentNode.position.x - CENTER.x;
    const dy = parentNode.position.y - CENTER.y;
    const angleToCenter = Math.atan2(dy, dx);
    const spread = Math.min(0.62, (siblings.length - 1) * 0.2);

    siblings.forEach((e, i) => {
      const localAngle = angleToCenter - spread / 2 + (siblings.length > 1 ? (i / (siblings.length - 1)) * spread : 0);
      out.push({
        id: e.id,
        kind: 'entity',
        entity: e,
        position: {
          x: parentNode.position.x + Math.cos(localAngle) * R_L2,
          y: parentNode.position.y + Math.sin(localAngle) * R_L2,
        },
      });
    });
  });

  // Belt 3 — external anchors. Place at fixed angular slots; if an anchor
  // declares a related sector, nudge it toward the corresponding L1 angle
  // for visual coherence.
  const totalAnchors = externalAnchors.length;
  const desired = externalAnchors.map((a, i) => {
    let angle = (i / totalAnchors) * Math.PI * 2 - Math.PI / 2;
    if (a.sector) {
      const sectorL1Index = l1.findIndex((e) => e.sector === a.sector);
      if (sectorL1Index >= 0) {
        const targetAngle = (sectorL1Index / l1.length) * Math.PI * 2 - Math.PI / 2;
        angle = lerpAngle(angle, targetAngle, 0.55);
      }
    }
    return { a, angle: normalizeAngle(angle) };
  });

  // Keep the sector pull, but enforce a minimum angular gap so anchor cards
  // never stack on top of each other.
  desired.sort((x, y) => x.angle - y.angle);
  const minGap = (Math.PI * 2 / Math.max(totalAnchors, 1)) * 0.8;
  for (let pass = 0; pass < 40; pass++) {
    let moved = false;
    for (let i = 0; i < desired.length; i++) {
      const cur = desired[i];
      const next = desired[(i + 1) % desired.length];
      const gap = normalizeAngle(next.angle - cur.angle) || Math.PI * 2;
      if (desired.length > 1 && gap < minGap) {
        const push = (minGap - gap) / 2;
        cur.angle = normalizeAngle(cur.angle - push);
        next.angle = normalizeAngle(next.angle + push);
        moved = true;
      }
    }
    if (!moved) break;
  }

  desired.forEach(({ a, angle }) => {
    out.push({
      id: a.id,
      kind: 'anchor',
      anchor: a,
      position: {
        x: CENTER.x + Math.cos(angle) * R_ANCHOR,
        y: CENTER.y + Math.sin(angle) * R_ANCHOR,
      },
    });
  });

  return out;
}

function normalizeAngle(a: number): number {
  const t = Math.PI * 2;
  return ((a % t) + t) % t;
}

function lerpAngle(a: number, b: number, t: number): number {
  // Shortest arc interpolation
  const diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  return a + diff * t;
}
