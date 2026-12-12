/**
 * Cockpit — top-level MVP frame.
 *
 *   ┌──────────────────────────────────────────────┐
 *   │ TopIntelligenceBar                            │
 *   ├────────────┬─────────────────────────────────┤
 *   │ Sidebar    │ SceneRouter (graph | analysis)   │
 *   └────────────┴─────────────────────────────────┘
 *
 * SystemToast renders transient AI notifications (non-intrusive).
 */
export declare function Cockpit(): import("react/jsx-runtime").JSX.Element;
