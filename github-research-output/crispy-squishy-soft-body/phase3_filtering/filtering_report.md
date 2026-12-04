# Filtering report

## Selected repositories

The shortlist contains 15 repositories. Ten were cloned for code reading. Selection favored browser execution, readable source, a license that can be checked, a small integration surface, and a technique that maps to the irreversible shell-to-dough transformation.

| Repository | Primary use | License | Direct fit |
| --- | --- | --- | --- |
| `onsetsu/bloob` | pressure and spring soft body | MIT | High |
| `matsuoka-601/Floaty` | PBD distance and area constraints | MIT | High |
| `GregTJ/softbody-dynamics` | minimal spring-mass baseline | Unlicense | Medium |
| `anuraghazra/Verly.js` | Canvas Verlet and interaction | MIT | High |
| `gkaemmer/rust-wasm-blob` | area-preserving blob boundary | license requires review | Medium |
| `Sam1983Aing/ticket-tear` | progressive irreversible breakage | license requires review | High for rupture |
| `philsawicki/soft-body-simulation` | Bullet soft body in browser | license requires review | Medium |
| `coderomm/jelly-slider` | WebGPU jelly rendering | MIT | Medium for rendering |
| `dmitrykurash/holocloth` | Three.js custom Verlet cloth | MIT | Medium for 3D direction |
| `milcktoast/particulate-medusae` | Three.js particle jelly | Artistic-2.0 | Medium for visual reference |
| `holtsetio/softbodies` | Three.js WebGPU FEM soft body | MIT | Low for first release |
| `matsuoka-601/Particles4All` | PBD particle solver | MIT | Low for first release |
| `juniorrojas/algovivo` | WASM energy-based soft bodies | MIT | Low for first release |
| `liquefy-ui/liquefy-ui` | shader jelly UI effects | MIT | Low for material only |
| `guerrillacontra/html5-es6-physics-rope` | small Canvas Verlet primitives | MIT | Medium for implementation style |

## Recommendation

Use the ideas from `Floaty`, `Verly.js`, and `ticket-tear` while writing a small project-specific solver. Do not add a full physics engine or WebGPU dependency in the first irreversible simulation pass.
