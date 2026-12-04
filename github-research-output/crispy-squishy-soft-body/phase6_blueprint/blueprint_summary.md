# Blueprint summary

## Recommendation

Build a small custom 2D solver in the current Vite + React project. Use Canvas for rendering and a particle ring plus interior particles for the object. Use PBD-style distance and area constraints for stability. Use breakable shell edges and a forward-only material state for irreversible behavior.

## Three.js decision

Do not add Three.js yet. It is useful for a future 3D version and for studying `ticket-tear` and `holocloth`, but it does not solve the core shell-to-dough transition. The first prototype should prove the material logic with fewer moving parts.

## Top references

1. `matsuoka-601/Floaty` for distance and area constraints.
2. `anuraghazra/Verly.js` for a compact browser loop.
3. `Sam1983Aing/ticket-tear` for irreversible spring breakage.
4. `gkaemmer/rust-wasm-blob` for area pressure.
5. `dmitrykurash/holocloth` for a later 3D rendering direction.

## Next engineering step

Implement the Canvas solver and irreversible state machine as an isolated module. Keep the current option row and page background unchanged while replacing only the main object renderer and interaction path.
