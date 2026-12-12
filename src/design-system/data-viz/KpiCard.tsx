import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Surface } from '@/design-system/primitives/Surface';
import { DeltaBadge } from './DeltaBadge';
import { Sparkline } from './Sparkline';
import { cn } from '@/lib/cn';

interface KpiCardProps {
  label: string;
  value: number;
  unit?: string;
  horizon?: string;
  delta?: number;
  invertDeltaColor?: boolean;
  sparkline?: number[];
  driver?: { label: string; time?: string };
  tone?: 'positive' | 'critical' | 'intel' | 'strategic' | 'neutral';
  format?: (v: number) => string;
  className?: string;
}

function AnimatedNumber({ value, format }: { value: number; format: (v: number) => string }) {
  const mv = useMotionValue(value);
  const [display, setDisplay] = useState(format(value));

  useEffect(() => {
    const controls = animate(mv, value, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(format(latest)),
    });
    return () => controls.stop();
  }, [value, format, mv]);

  return <span className="tabular-nums">{display}</span>;
}

export function KpiCard({
  label,
  value,
  unit,
  horizon,
  delta,
  invertDeltaColor,
  sparkline,
  driver,
  tone = 'neutral',
  format = (v) => v.toLocaleString('en-US', { maximumFractionDigits: 2 }),
  className,
}: KpiCardProps) {
  return (
    <Surface className={cn('p-4 flex flex-col gap-2.5', className)}>
      <div className="flex items-center justify-between">
        <span className="text-label text-ink-tertiary">{label}</span>
      </div>

      <div className="flex items-baseline gap-2">
        <motion.span
          key={Math.round(value * 100)}
          className="text-[24px] leading-[28px] font-semibold tracking-tight text-ink-primary"
        >
          <AnimatedNumber value={value} format={format} />
        </motion.span>
        {delta !== undefined && <DeltaBadge value={delta} invertColors={invertDeltaColor} />}
      </div>

      <div className="flex items-center justify-between gap-3 min-h-[28px]">
        <span className="text-[11px] text-ink-tertiary tracking-wide">
          {unit && <span>{unit}</span>}
          {unit && horizon && <span className="mx-1">·</span>}
          {horizon && <span>{horizon}</span>}
        </span>
        {sparkline && sparkline.length > 1 && <Sparkline data={sparkline} tone={tone} />}
      </div>

      {driver && (
        <div className="border-t border-hairline pt-2.5 mt-0.5">
          <span className="text-[11px] text-ink-tertiary">Driver: </span>
          <span className="text-[11px] text-ink-secondary font-medium">{driver.label}</span>
          {driver.time && <span className="text-[11px] text-ink-tertiary ml-1.5">· {driver.time}</span>}
        </div>
      )}
    </Surface>
  );
}
