import type { Severity } from '@/domain/models/types';
interface LivePulseProps {
    severity?: Severity;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** Optional label rendered right of the dot */
    label?: string;
    /** Continuous pulse — default true */
    active?: boolean;
    className?: string;
}
/**
 * LivePulse — central "I am live and reactive" indicator. A solid dot with a
 * concentric expanding ring. Use anywhere the UI needs to communicate
 * real-time activity (feed header, scenario controller, KPI label, etc.).
 */
export declare function LivePulse({ severity, size, label, active, className }: LivePulseProps): import("react/jsx-runtime").JSX.Element;
export {};
