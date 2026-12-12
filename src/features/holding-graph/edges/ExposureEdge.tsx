import { memo } from 'react';
import { BaseEdge, getBezierPath, type EdgeProps } from 'reactflow';
import { resolveStroke, type EdgeImpactData } from './edgeUtils';

/**
 * ExposureEdge — dashed line. Represents non-structural sensitivities such
 * as commodity exposure, FX exposure, supply-chain sensitivity. Lighter
 * visual weight than OperationalEdge.
 */
export const ExposureEdge = memo(function ExposureEdge({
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
    curvature: 0.28,
  });

  const { stroke, width, opacity } = resolveStroke(data, 'rgba(20,22,28,0.22)');
  const animated = Boolean(data?.impacted || data?.highlighted);

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        style={{
          stroke,
          strokeWidth: Math.max(width - 0.2, 0.9),
          opacity,
          strokeDasharray: '5 4',
          transition: 'stroke 600ms cubic-bezier(0.22,1,0.36,1), opacity 240ms ease',
        }}
      />
      {animated && (
        <circle r={2.6} fill={stroke}>
          <animateMotion dur="2s" repeatCount="indefinite" path={path} rotate="auto" />
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
        </circle>
      )}
    </>
  );
});
