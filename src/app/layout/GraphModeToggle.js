import { jsx as _jsx } from "react/jsx-runtime";
import { GlassPanel } from '@/design-system/primitives/GlassPanel';
import { useStore } from '@/state/store';
import { cn } from '@/lib/cn';
const modes = [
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
    return (_jsx(GlassPanel, { className: "absolute top-4 right-4 p-1 z-10", children: _jsx("div", { className: "flex items-center gap-0.5", children: modes.map((m) => (_jsx("button", { onClick: () => setViewMode(m.id), className: cn('h-7 px-2.5 text-[11.5px] rounded-xs font-medium transition-colors', active === m.id
                    ? 'bg-ink-primary text-white'
                    : 'text-ink-secondary hover:bg-surface-2 hover:text-ink-primary'), children: m.label }, m.id))) }) }));
}
