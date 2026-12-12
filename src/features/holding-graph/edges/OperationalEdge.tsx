import { memo } from 'react';
import { BaseEdge, getBezierPath, type EdgeProps } from 'reactflow';
import { resolveStroke, type EdgeImpactData } from './edgeUtils';

/**
 * OperationalEdge — solid structural/ownership line.
 *
 * Phase Finale upgrade:
 *   - 3-particle stream (staggered) when impacted, creating a light-flow effect
 *   - Trailing glow particle (large, low opacity) for depth
 *   - Faster cadence on critical vs elevated severity
 *   - Subtle base path glow when highlighted
 */
export const OperationalEdge = memo(function OperationalEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<EdgeImpactData>) {
  const [path] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    curvature: 0.2,
  });

  const { stroke, width, opacity } = resolveStroke(data, 'rgba(20,22,28,0.3)');
  const impacted    = Boolean(data?.impacted);
  const highlighted = Boolean(data?.highlighted);
  const animated    = impacted || highlighted;

  // Faster particles on critical severity for visual urgency
  const severity  = data?.impacted?.severity;
  const duration  = severity === 'critical' ? '1.0s' : severity === 'elevated' ? '1.3s' : '1.6s';
  const gDuration = severity === 'critical' ? '1.4s' : severity === 'elevated' ? '1.8s' : '2.2s';

  return (
    <>
      {/* ── Glow shadow (wide, very faint) — only when impacted ──────── */}
      {impacted && (
        <path
          d={path}
          fill="none"
          stroke={stroke}
          strokeWidth={8}
          opacity={0.06}
          style={{ filter: 'blur(3px)', transition: 'opacity 400ms ease' }}
        />
      )}

      {/* ── Base edge line ───────────────────────────────────────────── */}
      <BaseEdge
        id={id}
        path={path}
        style={{
          stroke,
          strokeWidth: width,
          opacity,
          transition: 'stroke 600ms cubic-bezier(0.22,1,0.36,1), stroke-width 240ms ease, opacity 240ms ease',
        }}
      />

      {/* ── Particle stream — 3 staggered particles ───────────────────── */}
      {animated && (
        <>
          {/* Particle 1 — lead */}
          <circle r={3.2} fill={stroke}>
            <animateMotion dur={duration} repeatCount="indefinite" path={path} rotate="auto" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={duration} repeatCount="indefinite" />
          </circle>

          {/* Particle 2 — mid */}
          <circle r={2.4} fill={stroke} opacity={0.7}>
            <animateMotion dur={duration} repeatCount="indefinite" path={path} begin={`calc(${duration} * 0.28)`} />
            <animate attributeName="opacity" values="0;0.7;0.7;0" keyTimes="0;0.1;0.85;1" dur={duration} repeatCount="indefinite" begin={`calc(${duration} * 0.28)`} />
          </circle>

          {/* Particle 3 — tail */}
          <circle r={1.8} fill={stroke} opacity={0.4}>
            <animateMotion dur={duration} repeatCount="indefinite" path={path} begin={`calc(${duration} * 0.52)`} />
            <animate attributeName="opacity" values="0;0.4;0.4;0" keyTimes="0;0.1;0.85;1" dur={duration} repeatCount="indefinite" begin={`calc(${duration} * 0.52)`} />
          </circle>

          {/* Glow trail — wide, slow, faint */}
          {impacted && (
            <circle r={7} fill={stroke} opacity={0.08}>
              <animateMotion dur={gDuration} repeatCount="indefinite" path={path} />
              <animate attributeName="opacity" values="0;0.08;0" keyTimes="0;0.5;1" dur={gDuration} repeatCount="indefinite" />
            </circle>
          )}
        </>
      )}
    </>
  );
});
