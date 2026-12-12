export * from './motion';
export * from './severity';
// ─── Spacing ───────────────────────────────────────────────────────────────
export const spacing = {
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
    '4xl': 56,
    '5xl': 80,
};
// ─── Radii (mirror of tailwind config) ─────────────────────────────────────
export const radii = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
};
// ─── Elevations ────────────────────────────────────────────────────────────
export const elevations = {
    flat: 'none',
    card: '0 1px 2px rgba(20,22,28,0.04), 0 8px 24px -12px rgba(20,22,28,0.08)',
    glass: '0 12px 40px -16px rgba(20,22,28,0.18)',
    focus: '0 0 0 3px rgba(46,107,230,0.18)',
};
