import type { StateCreator } from 'zustand';
import type { StoreState } from '@/state/types';
import type { Lang } from '@/i18n';

/**
 * Two-view MVP architecture:
 *   'graph'    → Vue Globale (the React Flow canvas — the hero)
 *   'analysis' → Analyse IA & Recommandations (reasoning + recos + events)
 */
export type SceneId = 'graph' | 'dashboard' | 'analysis' | 'regulatory';

export interface UiSlice {
  scene: SceneId;
  reducedMotion: boolean;
  commandPaletteOpen: boolean;
  language: Lang;

  setScene: (s: SceneId) => void;
  setCommandPaletteOpen: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  setLanguage: (lang: Lang) => void;
}

export const createUiSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  UiSlice
> = (set) => ({
  scene: 'graph',
  reducedMotion: false,
  commandPaletteOpen: false,
  language: 'en',

  setScene: (s) =>
    set((d) => {
      d.scene = s;
    }),

  setCommandPaletteOpen: (v) =>
    set((d) => {
      d.commandPaletteOpen = v;
    }),

  setReducedMotion: (v) =>
    set((d) => {
      d.reducedMotion = v;
    }),

  setLanguage: (lang) =>
    set((d) => {
      d.language = lang;
    }),
});
