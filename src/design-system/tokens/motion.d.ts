import type { Transition, Variants } from 'framer-motion';
export declare const easings: {
    readonly smooth: readonly [0.22, 1, 0.36, 1];
    readonly enter: readonly [0.16, 1, 0.3, 1];
    readonly inOut: readonly [0.65, 0, 0.35, 1];
    readonly linear: readonly [0, 0, 1, 1];
};
export declare const durations: {
    readonly micro: 0.12;
    readonly short: 0.24;
    readonly medium: 0.32;
    readonly long: 0.48;
    readonly recompose: 0.8;
    readonly scene: 1.2;
};
export declare const stagger: {
    readonly fast: 0.04;
    readonly default: 0.06;
    readonly slow: 0.1;
};
export declare const transitions: {
    readonly smoothShort: Transition;
    readonly smoothMedium: Transition;
    readonly smoothLong: Transition;
    readonly enter: Transition;
    readonly recompose: Transition;
};
export declare const fadeInUp: Variants;
export declare const fadeIn: Variants;
export declare const slideInLeft: Variants;
export declare const slideInRight: Variants;
export declare const scaleIn: Variants;
export declare const staggerChildren: (gap?: number) => Variants;
export declare const livePulse: {
    scale: number[];
    transition: {
        duration: number;
        repeat: number;
        ease: readonly [0.65, 0, 0.35, 1];
    };
};
export declare const propagationPulse: {
    scale: number[];
    opacity: number[];
    transition: {
        duration: number;
        repeat: number;
        ease: "easeOut";
    };
};
