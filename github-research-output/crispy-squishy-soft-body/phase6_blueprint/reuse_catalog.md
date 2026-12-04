# Reuse catalog

## `anuraghazra/Verly.js`

- Reuse concept: Canvas loop, point and stick representation, local interaction.
- Source: `src/Verly.js`, `src/Point.js`, `src/Stick.js`.
- Dependency: browser Canvas and the repository's small vector classes.
- Effort: easy to adapt, medium to verify under the new state model.
- Caveat: the project license is MIT in the repository, but copied files should retain attribution.

## `matsuoka-601/Floaty`

- Reuse concept: distance and polygon area projection.
- Source: `solver.ts`.
- Dependency: the local `Vec2` type for a direct algorithm port. The full repo also uses Rust/WASM for fluids.
- Effort: easy for the two constraint classes, difficult for the full solver.
- Caveat: copy the constraint equations rather than the WASM integration.

## `Sam1983Aing/ticket-tear`

- Reuse concept: active spring flags, strain arrays, progressive severing, and one-way reset.
- Source: `src/verletPaperEngine.ts`.
- Dependency: Three.js and the ticket mesh in the original project. These are not needed for the state pattern.
- Effort: medium.
- Caveat: review the repository license and retain only the abstract state design until reuse is cleared.

## `gkaemmer/rust-wasm-blob`

- Reuse concept: area pressure and pointer attraction.
- Source: `src/physics.rs` and `src/SoftBody.js`.
- Dependency: Rust, wasm-bindgen, and a shared memory boundary.
- Effort: significant for the current app.
- Caveat: use as a mathematical reference only for the first pass.

## Deferred references

`jelly-slider`, `holocloth`, `particulate-medusae`, `softbodies`, and `soft-body-simulation` are rendering or 3D physics references. Their dependencies are too large for the first release.
