import { GlassPanel } from '@/design-system/primitives/GlassPanel';
import { useStore } from '@/state/store';
import type { GraphViewMode } from '@/state/slices/graphSlice';
import { cn } from '@/lib/cn';

const modes: { id: GraphViewMode; label: string }[] = [
  { id: 'ownership', label: 'Ownership' },
  { id: 'exposure', label: 'Exposure' },
  { id: 'risk', label: 'Risk heat' },
];

/**
 * GraphModeToggle — bound to the graph slice. Phase-2 only the toggle is
 * wired; the alternative layouts will be implemented in the next iteration.
 */
export function GraphModeToggle() {
  const active = useStore((s) => s.viewMode);
  const setViewMode = useStore((s) => s.setViewMode);

  return (
    <GlassPanel className="absolute top-4 right-4 p-1 z-10">
      <div className="flex items-center gap-0.5">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setViewMode(m.id)}
            className={cn(
              'h-7 px-2.5 text-[11.5px] rounded-xs font-medium transition-colors',
              active === m.id
                ? 'bg-ink-primary text-white'
                : 'text-ink-secondary hover:bg-surface-2 hover:text-ink-primary',
            )}
          >
            {m.label}
          </button>
        ))}
      </div>
    </GlassPanel>
  );
}
