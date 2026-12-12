import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeaderProps {
  index?: string | number;
  title: string;
  meta?: ReactNode;
  /** Decorative trailing rule */
  rule?: boolean;
  className?: string;
}

/**
 * SectionHeader — sober, numbered section divider used inside the reasoning
 * surface, exposure analytics, and any place where structured narrative is
 * laid out. Mirrors a McKinsey deck style: short label, faint index,
 * hairline rule.
 */
export function SectionHeader({ index, title, meta, rule = true, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      {index !== undefined && (
        <span className="text-[10px] font-mono text-ink-tertiary tabular-nums">
          {typeof index === 'number' ? String(index).padStart(2, '0') : index}
        </span>
      )}
      <h3 className="text-[11.5px] font-semibold text-ink-primary uppercase tracking-wider">
        {title}
      </h3>
      {meta && <span className="text-[10.5px] text-ink-tertiary">{meta}</span>}
      {rule && <div className="flex-1 h-px bg-hairline" />}
    </div>
  );
}
