import { type HTMLAttributes } from 'react';
type Tone = 'neutral' | 'intel' | 'positive' | 'strategic' | 'critical' | 'watch';
interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: Tone;
    dot?: boolean;
    size?: 'sm' | 'md';
}
export declare function Chip({ tone, dot, size, className, children, ...props }: ChipProps): import("react/jsx-runtime").JSX.Element;
export {};
