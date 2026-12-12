import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { type ReactNode, type HTMLAttributes } from 'react';
import { fadeInUp, fadeIn, scaleIn, slideInLeft, slideInRight, staggerChildren } from '@/design-system/tokens/motion';

type Preset = 'fade' | 'fadeUp' | 'scale' | 'slideLeft' | 'slideRight' | 'stagger';

const presets: Record<Preset, Variants> = {
  fade: fadeIn,
  fadeUp: fadeInUp,
  scale: scaleIn,
  slideLeft: slideInLeft,
  slideRight: slideInRight,
  stagger: staggerChildren(),
};

type DragHandlerProps =
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration'
  | 'onTransitionEnd';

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
export function AnimatedContainer({
  preset = 'fadeUp',
  show = true,
  presence = false,
  delay = 0,
  as = 'div',
  children,
  ...rest
}: AnimatedContainerProps) {
  const variants = presets[preset];
  const Tag = motion[as];

  const node = (
    <Tag
      variants={variants}
      initial="hidden"
      animate={show ? 'visible' : 'hidden'}
      exit="exit"
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );

  if (presence) {
    return <AnimatePresence mode="wait">{show && node}</AnimatePresence>;
  }
  return node;
}
