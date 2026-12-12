// ─── Severity tokens ───────────────────────────────────────────────────────
// Centralised mapping between the domain `Severity` value and visual primitives.
// Everything that renders severity (chips, indicators, edges, nodes, rings)
// MUST read from here — no ad-hoc colour mapping in components.
export const severityRgb = {
    info: '46 107 230',
    watch: '201 154 46',
    elevated: '217 122 44',
    critical: '192 57 43',
};
export const severityHex = {
    info: '#2E6BE6',
    watch: '#C99A2E',
    elevated: '#D97A2C',
    critical: '#C0392B',
};
export const severityLabel = {
    info: 'Informational',
    watch: 'Watch',
    elevated: 'Elevated',
    critical: 'Critical',
};
export const severityWeight = {
    info: 0.25,
    watch: 0.5,
    elevated: 0.75,
    critical: 1,
};
export const severityRingTw = {
    info: 'ring-sev-info/40',
    watch: 'ring-sev-watch/55',
    elevated: 'ring-sev-elevated/65',
    critical: 'ring-sev-critical/75',
};
export const severityTextTw = {
    info: 'text-sev-info',
    watch: 'text-sev-watch',
    elevated: 'text-sev-elevated',
    critical: 'text-sev-critical',
};
export const severityBgTw = {
    info: 'bg-sev-info',
    watch: 'bg-sev-watch',
    elevated: 'bg-sev-elevated',
    critical: 'bg-sev-critical',
};
export const severityBorderTw = {
    info: 'border-sev-info/40',
    watch: 'border-sev-watch/40',
    elevated: 'border-sev-elevated/40',
    critical: 'border-sev-critical/45',
};
export const severityToChipTone = {
    info: 'intel',
    watch: 'watch',
    elevated: 'strategic',
    critical: 'critical',
};
