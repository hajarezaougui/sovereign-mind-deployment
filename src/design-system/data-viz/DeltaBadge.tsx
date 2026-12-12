import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatPercent } from '@/lib/format';

interface DeltaBadgeProps {
  value: number;
  invertColors?: boolean;
  className?: string;
}

export function DeltaBadge({ value, invertColors = false, className }: DeltaBadgeProps) {
  const isZero = Math.abs(value) < 0.01;
  const isPositive = value > 0;
  const isGood = invertColors ? !isPositive : isPositive;
  const color = isZero
    ? 'text-ink-tertiary'
    : isGood
    ? 'text-accent-positive'
    : 'text-accent-critical';

  return (
    <span className={cn('inline-flex items-center gap-0.5 font-mono text-[12px] font-medium tabular-nums', color, className)}>
      {isZero ? <Minus size={12} /> : isPositive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
      {formatPercent(Math.abs(value), false)}
    </span>
  );
}
