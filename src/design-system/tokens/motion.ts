// ─── Motion tokens ─────────────────────────────────────────────────────────
// Single source of truth for durations, easings, and Framer Motion variants.
// Importing from here keeps the entire app on the same "tempo".

import type { Transition, Variants } from 'framer-motion';

export const easings = {
  // Out-expo — primary easing for the entire product (calm, institutional)
  smooth: [0.22, 1, 0.36, 1] as const,
  // Subtle in for entering UI
  enter: [0.16, 1, 0.3, 1] as const,
  // Symmetrical, used for layout shifts
  inOut: [0.65, 0, 0.35, 1] as const,
  // Linear — only for marquees / continuous flows
  linear: [0, 0, 1, 1] as const,
} as const;

export const durations = {
  micro: 0.12,
  short: 0.24,
  medium: 0.32,
  long: 0.48,
  recompose: 0.8,
  scene: 1.2,
} as const;

export const stagger = {
  fast: 0.04,
  default: 0.06,
  slow: 0.1,
} as const;

// ─── Reusable transitions ──────────────────────────────────────────────────
export const transitions = {
  smoothShort: { duration: durations.short, ease: easings.smooth } as Transition,
  smoothMedium: { duration: durations.medium, ease: easings.smooth } as Transition,
  smoothLong: { duration: durations.long, ease: easings.smooth } as Transition,
  enter: { duration: durations.medium, ease: easings.enter } as Transition,
  recompose: { duration: durations.recompose, ease: easings.smooth } as Transition,
} as const;

// ─── Variant presets ───────────────────────────────────────────────────────
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: transitions.smoothMedium },
  exit: { opacity: 0, y: -4, transition: transitions.smoothShort },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.smoothMedium },
  exit: { opacity: 0, transition: transitions.smoothShort },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: transitions.smoothMedium },
  exit: { opacity: 0, x: -4, transition: transitions.smoothShort },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 8 },
  visible: { opacity: 1, x: 0, transition: transitions.smoothMedium },
  exit: { opacity: 0, x: 4, transition: transitions.smoothShort },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitions.smoothMedium },
  exit: { opacity: 0, scale: 0.98, transition: transitions.smoothShort },
};

export const staggerChildren = (gap: number = stagger.default): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: gap, delayChildren: 0.05 },
  },
});

// ─── Pulse / live indicators ───────────────────────────────────────────────
export const livePulse = {
  scale: [1, 1.04, 1],
  transition: { duration: 1.6, repeat: Infinity, ease: easings.inOut },
};

export const propagationPulse = {
  scale: [1, 1.6],
  opacity: [0.7, 0],
  transition: { duration: 1.4, repeat: Infinity, ease: 'easeOut' as const },
};
