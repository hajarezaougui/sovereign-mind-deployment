export const createUiSlice = (set) => ({
    scene: 'graph',
    reducedMotion: false,
    commandPaletteOpen: false,
    language: 'en',
    setScene: (s) => set((d) => {
        d.scene = s;
    }),
    setCommandPaletteOpen: (v) => set((d) => {
        d.commandPaletteOpen = v;
    }),
    setReducedMotion: (v) => set((d) => {
        d.reducedMotion = v;
    }),
    setLanguage: (lang) => set((d) => {
        d.language = lang;
    }),
});
