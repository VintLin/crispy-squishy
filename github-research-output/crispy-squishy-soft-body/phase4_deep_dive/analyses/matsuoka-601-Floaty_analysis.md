# matsuoka-601/Floaty

## What it implements

`solver.ts` defines `DistanceConstraint` and `VolumeConstraint`. Distance projection preserves edge lengths. Volume projection uses the polygon signed area and per-particle gradients. `mouseProject` moves a small neighborhood around the dragged particle instead of teleporting the whole body. The solver also connects particle data to a Rust/WASM fluid solver.

## Relevance

This is the strongest browser-side reference for the dough stage. We can use distance constraints for local cohesion and an adjustable area constraint for the pre-knead shell. The irreversible state can reduce area stiffness, remove shell constraints, and increase neighbor attraction as kneading progresses.

## Integration assessment

The solver is readable, but Floaty includes a Rust/WASM fluid path, neighbor buffers, and multithreading. That complexity is unnecessary for one object and makes deployment heavier.

## Verdict

Copy the constraint ideas into a small project-specific TypeScript solver. Keep the WASM fluid path out of the first implementation.
