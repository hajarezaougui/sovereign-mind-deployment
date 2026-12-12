// Combined store-state type — extracted into its own module so each slice
// can target the WHOLE store via `StateCreator<StoreState, ..., SliceShape>`
// without producing a circular value-import with `store.ts`. Type-only.
export {};
