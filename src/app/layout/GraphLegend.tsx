import { GlassPanel } from '@/design-system/primitives/GlassPanel';
import { StatusIndicator } from '@/design-system/primitives/StatusIndicator';
import type { Severity } from '@/domain/models/types';

const items: Array<{ severity?: Severity; label: string }> = [
  { label: 'Stable' },
  { severity: 'info', label: 'Info' },
  { severity: 'watch', label: 'Watch' },
  { severity: 'elevated', label: 'Elevated' },
  { severity: 'critical', label: 'Critical' },
];

export function GraphLegend() {
  return (
    <GlassPanel className="absolute top-4 left-4 p-2.5 pr-3.5 z-10">
      <div className="text-[10px] uppercase tracking-wider font-medium text-ink-tertiary mb-1.5">
        Impact severity
      </div>
      <div className="flex items-center gap-3">
        {items.map((i) => (
          <StatusIndicator
            key={i.label}
            severity={i.severity}
            status={i.severity ? undefined : 'idle'}
            size="xs"
            label={i.label}
          />
        ))}
      </div>
    </GlassPanel>
  );
}
