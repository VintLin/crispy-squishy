# Technique map

| Need | Reference | Code evidence | Adaptation |
| --- | --- | --- | --- |
| Stable perimeter | `Floaty` | `solver.ts:8-30` | project distance constraints around the shell ring |
| Preserve intact shape | `Floaty`, `rust-wasm-blob` | `solver.ts:45-89`, `physics.rs:101-179` | use area stiffness before rupture |
| Local pointer deformation | `Floaty` | `solver.ts:32-41` | move a local particle neighborhood with falloff |
| Simple animation loop | `Verly.js` | `src/Verly.js:127-157` | keep update, render and interaction separate |
| Breakable shell | `ticket-tear` | `verletPaperEngine.ts:17-40`, `325-365` | mark shell edges inactive after local strain threshold |
| Progressive breakage | `ticket-tear` | `verletPaperEngine.ts:405-452`, `747-779` | accumulate crack progress and sever nearby edges |
| Post-break compaction | no direct match | gap across reviewed repos | increase cohesion and lower area target for dough particles |
| Web material polish | `jelly-slider`, `holocloth` | WebGPU/SDF and custom Verlet cloth | optional future renderer layer |

## Gap

The reviewed projects model either elastic deformation or irreversible tearing. The shell-to-dough transformation needs a project-specific material state. After a shell edge breaks, its particles should gradually join the dough neighborhood, lose their shell rest distances, and be rendered with a softer surface.
