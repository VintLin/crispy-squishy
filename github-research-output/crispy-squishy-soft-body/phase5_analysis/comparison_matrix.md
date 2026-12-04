# Comparison matrix

| Repository | Runtime | Solver | Interaction | Irreversible state | License | Reuse |
| --- | --- | --- | --- | --- | --- | --- |
| `onsetsu/bloob` | Browser JS | springs + pressure | engine callbacks | no built-in shell break | MIT | medium |
| `matsuoka-601/Floaty` | Browser TS + Rust/WASM | PBD distance + area | local particle projection | no | MIT | medium |
| `GregTJ/softbody-dynamics` | Browser JS | spring-mass-damper | direct node simulation | no | Unlicense | easy |
| `anuraghazra/Verly.js` | Browser Canvas | Verlet sticks | mouse drag | cloth stick tear | MIT | easy |
| `gkaemmer/rust-wasm-blob` | React + Rust/WASM | edge tension + area pressure | pointer attraction | no | review | medium |
| `Sam1983Aing/ticket-tear` | Three.js + TS | Verlet breakable springs | grab, pull, slice | yes | review | medium |
| `coderomm/jelly-slider` | WebGPU | shader animation | pointer-driven jelly | no | MIT | difficult |
| `dmitrykurash/holocloth` | Three.js + TS | custom Verlet cloth | grab and throw | no | MIT | medium |
| `milcktoast/particulate-medusae` | Three.js/WebGL | particle jelly | interactive forces | no | Artistic-2.0 | difficult |
| `holtsetio/softbodies` | Three.js WebGPU | GPU FEM tetrahedra | collisions | no | MIT | difficult |
| `philsawicki/soft-body-simulation` | Three.js + Ammo/WASM | Bullet soft body | collisions | no | review | difficult |

## Decision

The first production solver should be project-specific TypeScript with a Canvas or SVG renderer. Three.js becomes justified when the design requires a volumetric 3D object, camera motion, real lighting, or GPU mesh simulation.
