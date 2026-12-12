import { type HTMLAttributes } from 'react';
import type { ChipTone } from '@/design-system/tokens/severity';
interface IntelligenceTagProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: ChipTone;
    /** Show leading status dot */
    dot?: boolean;
    /** Pulsing dot for "live" signals */
    pulse?: boolean;
    size?: 'sm' | 'md';
    /** Add a faint trailing icon slot */
    trailing?: React.ReactNode;
}
/**
 * IntelligenceTag — semantic, named pill used to qualify intelligence
 * objects (events, recommendations, signals, entities). Extends the
 * primitive Chip with an optional `pulse` for "live" data.
 *
 * This is the canonical tag for the entire product. Chip is kept as a
 * lower-level building block; prefer this for anything user-facing.
 */
export declare function IntelligenceTag({ tone, dot, pulse, size, trailing, className, children, ...props }: IntelligenceTagProps): import("react/jsx-runtime").JSX.Element;
export {};
