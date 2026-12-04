# Deep-dive summary

## Repeated implementation patterns

1. A boundary particle ring is enough to create a convincing 2D blob.
2. Distance constraints preserve local cohesion.
3. Area or volume constraints keep an intact object inflated.
4. Pointer interaction works best when it moves a local neighborhood and lets constraints propagate the motion.
5. Irreversible behavior is represented by deactivating constraints or permanently changing rest values.
6. Rendering can remain separate from the solver. Canvas, SVG, Three.js, and WebGPU are interchangeable presentation layers around the state model.

## Best matches

- `Floaty` provides the most direct PBD distance and area constraint reference.
- `Verly.js` provides the smallest browser-facing Canvas loop and interaction shape.
- `ticket-tear` provides the most useful breakable-spring and progressive irreversible state model.
- `rust-wasm-blob` provides a compact area-pressure blob reference, with a heavier build boundary.

## Three.js finding

Three.js is not required for the first target. The required behavior is 2D topology change and material-state accumulation. Three.js would solve scene, mesh, lighting, and 3D rendering concerns while leaving the irreversible shell-to-dough state model to us. A Canvas renderer with a triangulated 2D mesh keeps that model easier to inspect and the deployment closer to the existing project.
