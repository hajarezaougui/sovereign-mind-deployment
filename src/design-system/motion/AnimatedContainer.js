import { jsx as _jsx } from "react/jsx-runtime";
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, fadeIn, scaleIn, slideInLeft, slideInRight, staggerChildren } from '@/design-system/tokens/motion';
const presets = {
    fade: fadeIn,
    fadeUp: fadeInUp,
    scale: scaleIn,
    slideLeft: slideInLeft,
    slideRight: slideInRight,
    stagger: staggerChildren(),
};
/**
 * AnimatedContainer — declarative motion wrapper. Pick a preset and you get
 * a consistent, in-app motion language without writing variants per call site.
 *
 * Combine with `presence` for AnimatePresence-controlled mount/unmount.
 */
export function AnimatedContainer({ preset = 'fadeUp', show = true, presence = false, delay = 0, as = 'div', children, ...rest }) {
    const variants = presets[preset];
    const Tag = motion[as];
    const node = (_jsx(Tag, { variants: variants, initial: "hidden", animate: show ? 'visible' : 'hidden', exit: "exit", transition: delay ? { delay } : undefined, ...rest, children: children }));
    if (presence) {
        return _jsx(AnimatePresence, { mode: "wait", children: show && node });
    }
    return node;
}
