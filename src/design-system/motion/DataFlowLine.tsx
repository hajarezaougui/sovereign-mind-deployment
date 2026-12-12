import { useId } from 'react';
import { cn } from '@/lib/cn';
import type { Severity } from '@/domain/models/types';
import { severityHex } from '@/design-system/tokens/severity';

interface DataFlowLineProps {
  /** Source and target as relative CSS coordinates (0..1 within an SVG viewBox) */
  from: { x: number; y: number };
  to: { x: number; y: number };
  severity?: Severity;
  /** Particle speed (seconds) */
  duration?: number;
  /** Render the underlying static stroke */
  showStroke?: boolean;
  /** Particle count along the path */
  particles?: number;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * DataFlowLine — a low-level SVG primitive that draws a Bézier line between
 * two points with travelling particles. Used to depict "data is moving" in
 * lightweight contexts (mini reasoning diagrams, sidebar viz, popovers).
 *
 * For the main holding graph use the ImpactEdge component instead.
 */
export function DataFlowLine({
  from,
  to,
  severity = 'info',
  duration = 1.6,
  showStroke = true,
  particles = 1,
  width = 200,
  height = 80,
  className,
}: DataFlowLineProps) {
  const id = useId();
  const x1 = from.x * width;
  const y1 = from.y * height;
  const x2 = to.x * width;
  const y2 = to.y * height;

  // Curved path — control points pulled toward middle for an elegant bend
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 - Math.min(20, Math.abs(x2 - x1) * 0.18);
  const path = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

  const color = severityHex[severity];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('block overflow-visible', className)}
      aria-hidden
    >
      <defs>
        <linearGradient id={`stroke-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.1" />
          <stop offset="50%" stopColor={color} stopOpacity="0.6" />
          <stop offset="100%" stopColor={color} stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {showStroke && (
        <path d={path} stroke={`url(#stroke-${id})`} strokeWidth={1.2} fill="none" strokeLinecap="round" />
      )}
      {Array.from({ length: particles }).map((_, i) => (
        <circle key={i} r={2.5} fill={color}>
          <animateMotion
            dur={`${duration}s`}
            repeatCount="indefinite"
            path={path}
            rotate="auto"
            begin={`${(duration / particles) * i}s`}
          />
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur={`${duration}s`}
            repeatCount="indefinite"
            begin={`${(duration / particles) * i}s`}
          />
        </circle>
      ))}
    </svg>
  );
}
