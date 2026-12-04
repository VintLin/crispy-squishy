# Sam1983Aing/ticket-tear

## What it implements

`VerletPaperEngine` stores particle positions, previous positions, a breakable spring list, per-spring strain, and an `active` flag. `severSeamColumn` deactivates a column and applies recoil. `sliceSeamAtU` breaks a brush-sized region. `tearToFraction` and `triggerZipperTear` provide progressive one-way state changes. The update loop applies multiple spring relaxation iterations and tracks strain.

## Relevance

This is the clearest reference for irreversible interaction. The shell can be represented by breakable perimeter constraints. A threshold can open a crack near the pointer, while the broken section remains broken across later frames.

## Integration assessment

The engine uses Three.js and a 3D grid, which is more than this project needs. The state model and spring activation pattern can be adapted without taking the whole renderer.

## Verdict

Use its breakable-spring state model and progressive threshold behavior. Consider Three.js only if the object later becomes genuinely 3D.
