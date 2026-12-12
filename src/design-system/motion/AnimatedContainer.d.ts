import { type ReactNode, type HTMLAttributes } from 'react';
type Preset = 'fade' | 'fadeUp' | 'scale' | 'slideLeft' | 'slideRight' | 'stagger';
type DragHandlerProps = 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration' | 'onTransitionEnd';
interface AnimatedContainerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | DragHandlerProps> {
    preset?: Preset;
    /** Toggle the visibility transition — use for conditionally mounted content */
    show?: boolean;
    /** When show flips to false, exit transition runs */
    presence?: boolean;
    delay?: number;
    as?: 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer';
    children: ReactNode;
}
/**
 * AnimatedContainer — declarative motion wrapper. Pick a preset and you get
 * a consistent, in-app motion language without writing variants per call site.
 *
 * Combine with `presence` for AnimatePresence-controlled mount/unmount.
 */
export declare function AnimatedContainer({ preset, show, presence, delay, as, children, ...rest }: AnimatedContainerProps): import("react/jsx-runtime").JSX.Element;
export {};
