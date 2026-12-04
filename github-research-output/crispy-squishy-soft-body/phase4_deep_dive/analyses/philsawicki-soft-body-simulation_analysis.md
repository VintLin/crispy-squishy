# philsawicki/soft-body-simulation

## What it implements

The browser demo combines Three.js, ECSY, and Ammo.js compiled to WebAssembly. `SoftBodySystem` converts a BufferGeometry to indexed triangles, creates an Ammo soft body from the triangle mesh, and configures damping, pressure, friction, and stiffness.

## Relevance

It confirms that pressure and stiffness can be exposed as material controls on a browser soft body.

## Limitations

Ammo.js, ECSY, and a 3D mesh pipeline make this a large integration. A general soft-body engine also does not automatically provide our irreversible shell rupture and kneading accumulation.

## Verdict

Reference for a future 3D build. Do not add to the current Vite app.
