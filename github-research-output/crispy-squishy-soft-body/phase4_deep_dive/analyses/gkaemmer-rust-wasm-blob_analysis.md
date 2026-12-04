# gkaemmer/rust-wasm-blob

## What it implements

`physics.rs` uses a circular vertex boundary, edge tension, an area estimate, pressure when the area falls below the resting area, and a drag attraction toward the pointer. The JavaScript layer shares vertex data with Rust/WASM and renders the boundary as SVG polygons.

## Relevance

It shows a compact blob model with exactly the three forces needed for a first material prototype. The area constraint can keep an intact shell full while the drag force creates localized deformation.

## Limitations

The Rust/WASM toolchain adds build and deployment overhead. The model restores area, while our post-rupture dough needs controlled area loss and persistent compaction.

## Verdict

Strong algorithm reference. Keep the current app in JavaScript/TypeScript for the first pass.
