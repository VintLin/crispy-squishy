# GitHub Research Report: Crispy Squishy Soft Body

Generated: 2026-11-29 20:05

---

## Executive Summary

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

## 1. Discovery Statistics

- Repos discovered: **119** from **1** sources
- After filtering: **119** repos (top by composite score)
- Deep-dived: **10** repos

### Repos by Source

| Source | Count |
| ------ | ------: |
| search_github | 119 |

### Repos by Language

| Language | Count |
| ------ | ------: |
| C++ | 31 |
| JavaScript | 22 |
| C# | 22 |
| Python | 12 |
| TypeScript | 8 |
| Rust | 5 |
| GDScript | 4 |
| Unknown | 3 |
| HTML | 2 |
| Java | 2 |
| Go | 2 |
| Mathematica | 1 |
| Jupyter Notebook | 1 |
| Edge | 1 |
| Haxe | 1 |

### Stars Distribution

- Min: **3** | Max: **3792** | Median: **29** | Mean: **137.5**
- P25: **14** | P75: **101**

### Composite Score Distribution

| Score Range | Count |
| ------ | ------: |
| 0.0-0.2 | 119 |
| 0.2-0.4 | 0 |
| 0.4-0.6 | 0 |
| 0.6-0.8 | 0 |
| 0.8-1.0 | 0 |

### Activity

- Pushed in last 90 days: **20**
- Pushed in last year: **14**
- Older / unknown: **85**

### ML Frameworks

| Framework | Repos |
| ------ | ------: |
| PyTorch Lightning | 1 |

### License Distribution

| License | Count |
| ------ | ------: |
| MIT | 47 |
| None/Unknown | 46 |
| Apache-2.0 | 9 |
| GPL-3.0 | 6 |
| NOASSERTION | 4 |
| BSL-1.0 | 2 |
| WTFPL | 1 |
| Artistic-2.0 | 1 |
| MPL-2.0 | 1 |
| Unlicense | 1 |

## 2. Top Repositories

| Rank | Repo | Stars | Language | Composite | Description |
| ------: | ------ | ------: | ------ | ------: | ------ |
| 1 | [InteractiveComputerGraphics/PositionBasedDynamics](https://github.com/InteractiveComputerGraphics/PositionBasedDynamics) | 2301 | C++ | 0.460 | PositionBasedDynamics is a library for the physically-bas... |
| 2 | [JohannHotzel/UnitySimplePhysics](https://github.com/JohannHotzel/UnitySimplePhysics) | 409 | C# | 0.429 | Simple Physics provides lightweight, easy-to-use physics-... |
| 3 | [juniorrojas/algovivo](https://github.com/juniorrojas/algovivo) | 393 | JavaScript | 0.423 | An energy-based formulation for soft-bodied virtual creat... |
| 4 | [loicbourgois/gravitle](https://github.com/loicbourgois/gravitle) | 102 | JavaScript | 0.406 | Space jelly ships and floating gems |
| 5 | [argonrobotics-ai/alloy](https://github.com/argonrobotics-ai/alloy) | 84 | Python | 0.406 | Alloy: a multi-material, parallel physics engine for robo... |
| 6 | [swaggyliu/FlatWorld](https://github.com/swaggyliu/FlatWorld) | 46 | Python | 0.397 | 2D rigid/soft-body physics engine with simulation data pi... |
| 7 | [pockerhead/oxijolt](https://github.com/pockerhead/oxijolt) | 24 | Rust | 0.394 | Safe Rust bindings to Jolt Physics 5.6: rigid bodies, cha... |
| 8 | [yafei-ou/CRESSim-Neo](https://github.com/yafei-ou/CRESSim-Neo) | 27 | C++ | 0.392 | CRESSim-Neo is a GPU-accelerated position-based dynamics... |
| 9 | [wjsekrud/MallangPhysics](https://github.com/wjsekrud/MallangPhysics) | 20 | C++ | 0.392 | Open-source soft body plugin for Unreal Engine 5.6–5.8, w... |
| 10 | [Xooter/Open-Microcosm](https://github.com/Xooter/Open-Microcosm) | 24 | C++ | 0.387 | Open-source virtual microscope lab: real microorganisms,... |
| 11 | [chrissix666/Jellyfin-Cinema-Project](https://github.com/chrissix666/Jellyfin-Cinema-Project) | 13 | JavaScript | 0.384 | A first-person 3D cinema for Jellyfin Web. Watch and list... |
| 12 | [Mustenaka/AdaptorPhysX](https://github.com/Mustenaka/AdaptorPhysX) | 27 | C# | 0.383 | A deformable object(softbody, cloth, rope) implemented in... |
| 13 | [SheepyLord/Gmod-Model-Hotloader-with-Vulkan](https://github.com/SheepyLord/Gmod-Model-Hotloader-with-Vulkan) | 19 | C++ | 0.377 | Hotload MMD (PMX), VRM and static prop (FBX/Blend/obj/glb... |
| 14 | [liquefy-ui/liquefy-ui](https://github.com/liquefy-ui/liquefy-ui) | 8 | TypeScript | 0.374 | Liquid Glass UI components for React — real WebGL edge re... |
| 15 | [chrissix666/Jellyfin-ArtworkPlus](https://github.com/chrissix666/Jellyfin-ArtworkPlus) | 5 | HTML | 0.370 | A suite that brings Kodi-style custom artwork and multi-i... |
| 16 | [Denoax/pelagic-jellyfish-webgl](https://github.com/Denoax/pelagic-jellyfish-webgl) | 3 | JavaScript | 0.366 | A silent interactive WebGL descent through a living jelly... |
| 17 | [sebastianvasquezechavarria1234/jellyfish-three.js](https://github.com/sebastianvasquezechavarria1234/jellyfish-three.js) | 3 | JavaScript | 0.366 | 🌊✨There's something about jellyfish that makes you stop a... |
| 18 | [Sam1983Aing/ticket-tear](https://github.com/Sam1983Aing/ticket-tear) | 93 | TypeScript | 0.359 | A 3D ticket you can bend, flip and tear off. Verlet paper... |
| 19 | [appsinacup/godot-softbody2d](https://github.com/appsinacup/godot-softbody2d) | 388 | GDScript | 0.352 | Godot SoftBody2D - Plugin that adds deformable 2D soft body. |
| 20 | [dmitrykurash/holocloth](https://github.com/dmitrykurash/holocloth) | 215 | TypeScript | 0.346 | Real-time holographic cloth design tool. Drape posters an... |
| 21 | [Malaybhai11/web-slinger-pet](https://github.com/Malaybhai11/web-slinger-pet) | 67 | TypeScript | 0.343 | A tiny pixel-art web-slinging pet that lives on your land... |
| 22 | [jinleili/simuverse](https://github.com/jinleili/simuverse) | 102 | Rust | 0.334 | Simulate particle vector fields, fluid dynamics, procedur... |
| 23 | [LukeSkyWalker01/UnitySoftbodySimulation](https://github.com/LukeSkyWalker01/UnitySoftbodySimulation) | 11 | None | 0.330 |  |
| 24 | [matsuoka-601/Particles4All](https://github.com/matsuoka-601/Particles4All) | 112 | JavaScript | 0.328 | Unified particle solver for fluid and rigid bodies based... |
| 25 | [esimov/cloth-physics](https://github.com/esimov/cloth-physics) | 50 | Go | 0.324 | Desktop application for cloth physics simulation using Gi... |
| 26 | [naelstrof/blender-jiggle-physics](https://github.com/naelstrof/blender-jiggle-physics) | 123 | Python | 0.315 | A fork of the Wiggle 2 addon with a verlet algorithm, foc... |
| 27 | [subprotocol/verlet-js](https://github.com/subprotocol/verlet-js) | 3792 | JavaScript | 0.302 | A simple Verlet physics engine written in javascript |
| 28 | [diwi/PixelFlow](https://github.com/diwi/PixelFlow) | 1287 | Java | 0.284 | A Processing/Java library for high performance GPU-Comput... |
| 29 | [anuraghazra/Verly.js](https://github.com/anuraghazra/Verly.js) | 711 | JavaScript | 0.272 | :red_circle::wavy_dash::large_blue_circle::wavy_dash::bla... |
| 30 | [chrismarch/SoftBodySimulation](https://github.com/chrismarch/SoftBodySimulation) | 360 | C# | 0.267 | Squish! A quick exploration of mesh deformation in respon... |

## 3. Deep Analysis Summaries

### GregTJ-softbody-dynamics

# GregTJ/softbody-dynamics

## What it implements

`softbody.js` is a small forward-Euler spring-mass-damper simulation. Nodes integrate external forces, then integrate spring forces from their connected neighbors. The README describes a Hermite radial-basis approximation for the soft-body interior.

## Relevance

It demonstrates the smallest useful shape model and is easy to understand. It can serve as a prototype for pointer-driven deformation and spring damping.

## Limitations

Forward Euler needs conservative time steps and careful damping. The repository does not provide a persistent...

### Sam1983Aing-ticket-tear

# Sam1983Aing/ticket-tear

## What it implements

`VerletPaperEngine` stores particle positions, previous positions, a breakable spring list, per-spring strain, and an `active` flag. `severSeamColumn` deactivates a column and applies recoil. `sliceSeamAtU` breaks a brush-sized region. `tearToFraction` and `triggerZipperTear` provide progressive one-way state changes. The update loop applies multiple spring relaxation iterations and tracks strain.

## Relevance

This is the clearest reference for irreversible interaction. The shell can be represented by breakable perimeter constraints. A thr...

### anuraghazra-Verly.js

# anuraghazra/Verly.js

## What it implements

`src/Verly.js` owns a Canvas simulation loop with `update`, `render`, and `interact`. It creates entities from points and sticks. `createCloth` adds neighboring sticks and exposes a `tear` function that removes sticks when their distance exceeds a threshold.

## Relevance

The API shape is a good fit for the current Vite app. A single canvas, a small particle array, and an explicit frame loop can replace the current CSS-only deformation without adding a scene graph.

## Limitations

The tear example is threshold-based removal from a cloth. It d...

### coderomm-jelly-slider

# coderomm/jelly-slider

## What it implements

The project uses TypeGPU, WebGPU, signed-distance-field rendering, and physics-based animation. It exposes a canvas-oriented `initJellySlider` API and requires WebGPU support.

## Relevance

The SDF approach can produce a clean seamless soft surface and attractive material deformation. It does not provide the shell fracture and persistent particle mixing we need.

## Limitations

WebGPU support, shader authoring, and the Next.js/TypeGPU stack are a large dependency jump for this small static site.

## Verdict

Keep as a future rendering refere...

### gkaemmer-rust-wasm-blob

# gkaemmer/rust-wasm-blob

## What it implements

`physics.rs` uses a circular vertex boundary, edge tension, an area estimate, pressure when the area falls below the resting area, and a drag attraction toward the pointer. The JavaScript layer shares vertex data with Rust/WASM and renders the boundary as SVG polygons.

## Relevance

It shows a compact blob model with exactly the three forces needed for a first material prototype. The area constraint can keep an intact shell full while the drag force creates localized deformation.

## Limitations

The Rust/WASM toolchain adds build and deplo...

### holtsetio-softbodies

# holtsetio/softbodies

## What it implements

The project uses Three.js WebGPURenderer, TSL, tetrahedral geometry, and a GPU FEM solver. `SoftbodyInstance` builds vertices and tetrahedra. `FEMPhysics` packs tetrahedral and vertex data into structured GPU buffers and runs compute kernels.

## Relevance

It demonstrates a high-end route for volumetric dough and realistic material deformation.

## Limitations

Tetrahedral modeling, WebGPU compute, GPU buffers, and 3D assets are far beyond the current interaction scope. It also does not directly model a breakable shell.

## Verdict

Useful onl...

### matsuoka-601-Floaty

# matsuoka-601/Floaty

## What it implements

`solver.ts` defines `DistanceConstraint` and `VolumeConstraint`. Distance projection preserves edge lengths. Volume projection uses the polygon signed area and per-particle gradients. `mouseProject` moves a small neighborhood around the dragged particle instead of teleporting the whole body. The solver also connects particle data to a Rust/WASM fluid solver.

## Relevance

This is the strongest browser-side reference for the dough stage. We can use distance constraints for local cohesion and an adjustable area constraint for the pre-knead shell....

### milcktoast-particulate-medusae

# milcktoast/particulate-medusae

## What it implements

This is a Three.js/WebGL jellyfish simulation with a dedicated particulate physics source, queued constraints, custom shaders, interpolated rendering, audio, and post-processing. The code is a complete visual demo rather than a small reusable solver package.

## Relevance

It demonstrates how particle motion, interpolated rendering, and shader material can make a soft object feel alive. It is useful for later polish around internal motion and sound timing.

## Limitations

The code is old, the build relies on Grunt and a large graphic...

### onsetsu-bloob

# onsetsu/bloob

## What it implements

Bloob models a 2D body as boundary point masses. `lib/physics/body.js` builds the point-mass boundary and attaches spring and pressure systems. `lib/physics/springphysics.js` supports edge springs, internal springs and shape matching. `lib/physics/pressurephysics.js` computes a polygon area-like volume and pushes boundary points along cached normals.

## Relevance

The pressure plus spring split maps well to a soft dough interior and a flexible shell. The shape-matching system can provide a gentle memory of the original form before the shell ruptures....

### philsawicki-soft-body-simulation

# philsawicki/soft-body-simulation

## What it implements

The browser demo combines Three.js, ECSY, and Ammo.js compiled to WebAssembly. `SoftBodySystem` converts a BufferGeometry to indexed triangles, creates an Ammo soft body from the triangle mesh, and configures damping, pressure, friction, and stiffness.

## Relevance

It confirms that pressure and stiffness can be exposed as material controls on a browser soft body.

## Limitations

Ammo.js, ECSY, and a 3D mesh pipeline make this a large integration. A general soft-body engine also does not automatically provide our irreversible shel...

## 4. Cross-Repository Comparison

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

## 5. Technique-to-Code Mapping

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

## 6. Integration Blueprint

# Integration plan

## Objective

Turn the current CSS-only object into an irreversible 2D soft-material simulator that runs in the existing Vite + React page.

## Proposed architecture

```text
pointer input
    ↓
KneadController
    ↓
MaterialState + SoftBodySolver
    ↓
Particle positions, shell edge status, dough density
    ↓
CanvasRenderer + WebAudio feedback
```

## State model

```text
intact
  └─ local strain threshold → rupturing
rupturing
  └─ repeated contact → crumbled
crumbled
  └─ particles enter dough neighborhood → kneading
kneading
  └─ compactness and shell loss threshold → merged
```

Every state transition increases `damage`, `mixedMass`, and `compactness`. No automatic transition moves backward.

## Implementation sequence

1. Replace the CSS body with a Canvas surface while preserving the current minimal page layout.
2. Add a small perimeter particle ring and interior dough particles.
3. Implement distance projection and an area constraint based on `Floaty`.
4. Add a breakable shell edge array based on the active-spring pattern in `ticket-tear`.
5. Convert broken shell particles into dough particles with local attraction and lower shell stiffness.
6. Render shell, cracks, crumbs, and dough with separate layers.
7. Add synthesized crack and kneading sounds after the visual state is stable.
8. Add reset as a deliberate new-piece action. Do not reset automatically on release.

## Three.js gate

Do not add Three.js in step 1. Add it only if the Canvas prototype reaches a visual ceiling that requires 3D lighting, depth, volumetric shading, or camera interaction.

## Acceptance checks

- One press breaks only the local shell region.
- Repeated presses never restore a broken edge.
- Continued kneading reduces visible shell area and increases dough cohesion.
- The object settles without exploding or gaining area without input.
- Pointer and touch input produce the same state transitions.
- Reload starts a new piece unless persistence is explicitly added later.

## 7. Reusable Components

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

## Appendix A: Full Repo Database

| Repo | Stars | Language | Score | Source | Description |
| ------ | ------: | ------ | ------: | ------ | ------ |
| [arodic/jellyfish](https://github.com/arodic/jellyfish) | 63 | JavaScript | 0.000 | search_github | WebGL jellyfish demo |
| [coderomm/jelly-slider](https://github.com/coderomm/jelly-slider) | 29 | TypeScript | 0.000 | search_github |  |
| [luruke/corrente](https://github.com/luruke/corrente) | 22 | JavaScript | 0.000 | search_github | evening jelly experiment in WebGL |
| [chrissix666/Jellyfin-Cinema-Project](https://github.com/chrissix666/Jellyfin-Cinema-Project) | 13 | JavaScript | 0.000 | search_github | A first-person 3D cinema for Jellyfin Web. Watch and list... |
| [joshshadik/jelly-face](https://github.com/joshshadik/jelly-face) | 8 | JavaScript | 0.000 | search_github | A WebGL app that allows you to jiggle famous faces. |
| [liquefy-ui/liquefy-ui](https://github.com/liquefy-ui/liquefy-ui) | 8 | TypeScript | 0.000 | search_github | Liquid Glass UI components for React — real WebGL edge re... |
| [chrissix666/Jellyfin-ArtworkPlus](https://github.com/chrissix666/Jellyfin-ArtworkPlus) | 5 | HTML | 0.000 | search_github | A suite that brings Kodi-style custom artwork and multi-i... |
| [Denoax/pelagic-jellyfish-webgl](https://github.com/Denoax/pelagic-jellyfish-webgl) | 3 | JavaScript | 0.000 | search_github | A silent interactive WebGL descent through a living jelly... |
| [sebastianvasquezechavarria1234/jellyfish-three.js](https://github.com/sebastianvasquezechavarria1234/jellyfish-three.js) | 3 | JavaScript | 0.000 | search_github | 🌊✨There's something about jellyfish that makes you stop a... |
| [InteractiveComputerGraphics/PositionBasedDynamics](https://github.com/InteractiveComputerGraphics/PositionBasedDynamics) | 2301 | C++ | 0.000 | search_github | PositionBasedDynamics is a library for the physically-bas... |
| [Scrawk/Position-Based-Dynamics](https://github.com/Scrawk/Position-Based-Dynamics) | 334 | C# | 0.000 | search_github | Position based dynamics in Unity |
| [vitalight/Velvet](https://github.com/vitalight/Velvet) | 223 | C++ | 0.000 | search_github | A CUDA-accelerated cloth simulation engine based on Exten... |
| [wlgys8/PBDClothLearn](https://github.com/wlgys8/PBDClothLearn) | 126 | C# | 0.000 | search_github | Cloth Simulation by Position Based Dynamics + Unity Job S... |
| [matsuoka-601/Particles4All](https://github.com/matsuoka-601/Particles4All) | 112 | JavaScript | 0.000 | search_github | Unified particle solver for fluid and rigid bodies based... |
| [jinleili/simuverse](https://github.com/jinleili/simuverse) | 102 | Rust | 0.000 | search_github | Simulate particle vector fields, fluid dynamics, procedur... |
| [NiallHornFX/VerletClothMeshComponent](https://github.com/NiallHornFX/VerletClothMeshComponent) | 46 | C++ | 0.000 | search_github | Cloth Simulation using Position Based Dynamics (PBD) with... |
| [bwiberg/position-based-dynamics](https://github.com/bwiberg/position-based-dynamics) | 35 | C++ | 0.000 | search_github | Position-Based Dynamics in OpenCL, homework in Stanford's... |
| [akasaki1211/bifrost_AkPBD](https://github.com/akasaki1211/bifrost_AkPBD) | 35 | Mathematica | 0.000 | search_github | Compounds for Position Based Dynamics in Bifrost |
| [hanbollar/Position-Based-Dynamics](https://github.com/hanbollar/Position-Based-Dynamics) | 34 | C++ | 0.000 | search_github | A PBD simulation with triangulated obj and bgeo outputs f... |
| [yafei-ou/CRESSim-Neo](https://github.com/yafei-ou/CRESSim-Neo) | 27 | C++ | 0.000 | search_github | CRESSim-Neo is a GPU-accelerated position-based dynamics... |
| [branc116/rigid-body-simulation-with-extended-position-based-dynamics](https://github.com/branc116/rigid-body-simulation-with-extended-position-based-dynamics) | 21 | C++ | 0.000 | search_github | Reimplementation of "Detailed Rigid Body Simulation with... |
| [nobuo-nakagawa/cedec2022](https://github.com/nobuo-nakagawa/cedec2022) | 18 |  | 0.000 | search_github | CEDEC2022 Slide "Position Based Dynamics Onramp" |
| [IMP-Engine/Engine](https://github.com/IMP-Engine/Engine) | 17 | C++ | 0.000 | search_github | An implementation of Fast, Interactive Soft-Body Animatio... |
| [FZzzz/JellySimulation](https://github.com/FZzzz/JellySimulation) | 14 | C++ | 0.000 | search_github | A simple jelly simulation using Position Based Dynamics  |
| [amaury-aubel/PBD-2d-sim-gpu](https://github.com/amaury-aubel/PBD-2d-sim-gpu) | 13 | JavaScript | 0.000 | search_github | Position-Based Dynamics 2d simulation on the GPU |
| [nobuo-nakagawa/cedec2017](https://github.com/nobuo-nakagawa/cedec2017) | 11 |  | 0.000 | search_github | CEDEC2017 Slide "Position Based Dynamics Combo" |
| [nakjun/Position-Based-Dynamics-with-Unity-GPU](https://github.com/nakjun/Position-Based-Dynamics-with-Unity-GPU) | 10 | C# | 0.000 | search_github | Position Based Dynamics with Unity GPU |
| [matejd/DeformableArmadillo](https://github.com/matejd/DeformableArmadillo) | 10 | C++ | 0.000 | search_github | An experiment in position-based dynamics. |
| [diederickh/pbd](https://github.com/diederickh/pbd) | 10 | C++ | 0.000 | search_github | position based dynamics test |
| [eulersson/position-based-dynamics](https://github.com/eulersson/position-based-dynamics) | 10 | Jupyter Notebook | 0.000 | search_github | Point Based Dynamics notes and examples |
| [marcingajda/opencloth.ts](https://github.com/marcingajda/opencloth.ts) | 10 | TypeScript | 0.000 | search_github | Cloth simulation algorithms (Position Based Dynamics and... |
| [EmperorJack/PositionBasedDynamics](https://github.com/EmperorJack/PositionBasedDynamics) | 9 | C++ | 0.000 | search_github | Real-time Dynamics Simulation |
| [Ushio/PositionBasedDynamics-Simple-Demo](https://github.com/Ushio/PositionBasedDynamics-Simple-Demo) | 9 | C++ | 0.000 | search_github |  |
| [onsetsu/bloob](https://github.com/onsetsu/bloob) | 14 | JavaScript | 0.000 | search_github | A JavaScript soft-body physics engine |
| [juniorrojas/algovivo](https://github.com/juniorrojas/algovivo) | 393 | JavaScript | 0.000 | search_github | An energy-based formulation for soft-bodied virtual creat... |
| [Habrador/Ten-Minute-Physics-Unity](https://github.com/Habrador/Ten-Minute-Physics-Unity) | 363 | C# | 0.000 | search_github | Implementations in Unity of the Ten Minute Physics YouTub... |
| [milcktoast/particulate-medusae](https://github.com/milcktoast/particulate-medusae) | 345 | JavaScript | 0.000 | search_github | Soft body jellyfish simulation. |
| [kywind/real2sim-eval](https://github.com/kywind/real2sim-eval) | 251 | Python | 0.000 | search_github | Open-source code of the paper: Real-to-Sim Robot Policy E... |
| [seiing/SoftCon](https://github.com/seiing/SoftCon) | 166 | C++ | 0.000 | search_github | Author's implementation of SoftCon: Simulation and Contro... |
| [Q-Minh/position-based-dynamics](https://github.com/Q-Minh/position-based-dynamics) | 87 | C++ | 0.000 | search_github | eXtended Position based dynamics implementation with soft... |
| [argonrobotics-ai/alloy](https://github.com/argonrobotics-ai/alloy) | 84 | Python | 0.000 | search_github | Alloy: a multi-material, parallel physics engine for robo... |
| [swaggyliu/FlatWorld](https://github.com/swaggyliu/FlatWorld) | 46 | Python | 0.000 | search_github | 2D rigid/soft-body physics engine with simulation data pi... |
| [minliu01/SoftMAC](https://github.com/minliu01/SoftMAC) | 39 | Python | 0.000 | search_github | Code repository for our paper SoftMAC: Differentiable Sof... |
| [mikemarek/soft-body-physics](https://github.com/mikemarek/soft-body-physics) | 38 | Python | 0.000 | search_github | A 2D soft-body physics simulation implemented using a poi... |
| [Wulonghua/PhyBS](https://github.com/Wulonghua/PhyBS) | 27 | C++ | 0.000 | search_github | PhD independent study: implementing basic and important s... |
| [pockerhead/oxijolt](https://github.com/pockerhead/oxijolt) | 24 | Rust | 0.000 | search_github | Safe Rust bindings to Jolt Physics 5.6: rigid bodies, cha... |
| [Rafapp/jellyengine](https://github.com/Rafapp/jellyengine) | 24 | C++ | 0.000 | search_github | Jelly Engine - a 3D Game Engine focused on realtime soft... |
| [Xooter/Open-Microcosm](https://github.com/Xooter/Open-Microcosm) | 24 | C++ | 0.000 | search_github | Open-source virtual microscope lab: real microorganisms,... |
| [Liby99/mpm-rs](https://github.com/Liby99/mpm-rs) | 15 | Rust | 0.000 | search_github | Material Point Method for Soft Body/Fluid Physics Simulat... |
| [BFU-Graphics/PositionBasedDynamics](https://github.com/BFU-Graphics/PositionBasedDynamics) | 15 | C++ | 0.000 | search_github | Develop " Position Based Dynamics " based projects from s... |
| [nithinp7/Pies](https://github.com/nithinp7/Pies) | 15 | C++ | 0.000 | search_github | Pies is a constraint- and particle-based, soft-body physi... |
| [marcobuttiglione/Thoracoscopic-Training-VR](https://github.com/marcobuttiglione/Thoracoscopic-Training-VR) | 14 | C# | 0.000 | search_github | VR-based thoracoscopic surgery simulator using advanced s... |
| [GrahamZen/Soft-Body-Simulation-CUDA](https://github.com/GrahamZen/Soft-Body-Simulation-CUDA) | 13 | Edge | 0.000 | search_github | A real-time soft body simulation framework (Incremental P... |
| [YukunXia/Mass-Spring-System-for-Soft-Body-Simulation](https://github.com/YukunXia/Mass-Spring-System-for-Soft-Body-Simulation) | 10 | Python | 0.000 | search_github |  |
| [shuosha/policy_training](https://github.com/shuosha/policy_training) | 10 | Python | 0.000 | search_github | Imitation learning policy training and inference framewor... |
| [philsawicki/soft-body-simulation](https://github.com/philsawicki/soft-body-simulation) | 9 | JavaScript | 0.000 | search_github | Soft Body simulation running in the browser using Bullet... |
| [Q-Minh/soft-body-simulator](https://github.com/Q-Minh/soft-body-simulator) | 9 | C++ | 0.000 | search_github | Soft Body Simulation Viewer for Fast Prototyping |
| [Succyboi/SortOfSoftBody](https://github.com/Succyboi/SortOfSoftBody) | 9 | C# | 0.000 | search_github | Inaccurate but fun soft body simulation for Unity |
| [nithinp7/PiesForMaya](https://github.com/nithinp7/PiesForMaya) | 9 | C++ | 0.000 | search_github | Pies for Maya is a plugin integration of our soft-body ph... |
| [diwi/PixelFlow](https://github.com/diwi/PixelFlow) | 1287 | Java | 0.000 | search_github | A Processing/Java library for high performance GPU-Comput... |
| [JohannHotzel/UnitySimplePhysics](https://github.com/JohannHotzel/UnitySimplePhysics) | 409 | C# | 0.000 | search_github | Simple Physics provides lightweight, easy-to-use physics-... |
| [appsinacup/godot-softbody2d](https://github.com/appsinacup/godot-softbody2d) | 388 | GDScript | 0.000 | search_github | Godot SoftBody2D - Plugin that adds deformable 2D soft body. |
| [chrismarch/SoftBodySimulation](https://github.com/chrismarch/SoftBodySimulation) | 360 | C# | 0.000 | search_github | Squish! A quick exploration of mesh deformation in respon... |
| [Ideefixze/Softbodies](https://github.com/Ideefixze/Softbodies) | 255 | C# | 0.000 | search_github | Softbodies, jiggly items and other slimy stuff in Unity |
| [ehsanwwe/Unity-SoftBody-physics](https://github.com/ehsanwwe/Unity-SoftBody-physics) | 133 | C# | 0.000 | search_github | Add softbody physics to unity Free |
| [andywiecko/PBD2D](https://github.com/andywiecko/PBD2D) | 123 | C# | 0.000 | search_github | Unity Position Based Dynamics in two dimensions |
| [holtsetio/softbodies](https://github.com/holtsetio/softbodies) | 122 | JavaScript | 0.000 | search_github | Realtime softbody simulation in the browser with WebGPU |
| [loicbourgois/gravitle](https://github.com/loicbourgois/gravitle) | 102 | JavaScript | 0.000 | search_github | Space jelly ships and floating gems |
| [calleluks/SoftBodyDemo](https://github.com/calleluks/SoftBodyDemo) | 92 | C# | 0.000 | search_github | A demo of soft body physics in Unity 5 |
| [omarvision/Softbody-Physics-Spring-Joint-](https://github.com/omarvision/Softbody-Physics-Spring-Joint-) | 60 | C# | 0.000 | search_github | Turn a mesh mushy with softbody physics. How can I make s... |
| [matsuoka-601/Floaty](https://github.com/matsuoka-601/Floaty) | 60 | TypeScript | 0.000 | search_github | 2D fluid & soft body simulation based on Position Based D... |
| [asaia/Softbody_Physics_UE5](https://github.com/asaia/Softbody_Physics_UE5) | 46 | C++ | 0.000 | search_github | Implementation of the "A Constraint-based Formulation of... |
| [nitronoid/csb](https://github.com/nitronoid/csb) | 42 | C++ | 0.000 | search_github | A cloth and soft body simulation library, using position... |
| [GregTJ/softbody-dynamics](https://github.com/GregTJ/softbody-dynamics) | 38 | JavaScript | 0.000 | search_github | A 2D softbody dynamics simulation with p5.js |
| [bzgeb/UnitySoftbodyDeformation](https://github.com/bzgeb/UnitySoftbodyDeformation) | 31 | C# | 0.000 | search_github | An example of mesh deformation in Unity |
| [Mustenaka/AdaptorPhysX](https://github.com/Mustenaka/AdaptorPhysX) | 27 | C# | 0.000 | search_github | A deformable object(softbody, cloth, rope) implemented in... |
| [smacke/pressure-softbody](https://github.com/smacke/pressure-softbody) | 22 | Java | 0.000 | search_github | Pressurized soft body simulation in 2 dimensions. |
| [gkaemmer/rust-wasm-blob](https://github.com/gkaemmer/rust-wasm-blob) | 20 | JavaScript | 0.000 | search_github | Softbody physics in Rust with WASM |
| [wjsekrud/MallangPhysics](https://github.com/wjsekrud/MallangPhysics) | 20 | C++ | 0.000 | search_github | Open-source soft body plugin for Unreal Engine 5.6–5.8, w... |
| [SheepyLord/Gmod-Model-Hotloader-with-Vulkan](https://github.com/SheepyLord/Gmod-Model-Hotloader-with-Vulkan) | 19 | C++ | 0.000 | search_github | Hotload MMD (PMX), VRM and static prop (FBX/Blend/obj/glb... |
| [joonatansir/softbody](https://github.com/joonatansir/softbody) | 17 | C# | 0.000 | search_github | Soft body physics using Position Based Dynamics |
| [schteppe/goo-cannon-softbody](https://github.com/schteppe/goo-cannon-softbody) | 16 | JavaScript | 0.000 | search_github | Experimenting with soft body simulation using Cannon.js i... |
| [0707yiliu/SoftBodyInsertion](https://github.com/0707yiliu/SoftBodyInsertion) | 15 | Python | 0.000 | search_github |  |
| [Hipxel-dev/Softbody-Maker](https://github.com/Hipxel-dev/Softbody-Maker) | 13 | GDScript | 0.000 | search_github | A little game about making softbodies. You click and you... |
| [Biped-Potato/GPU-Softbody-Physics-2D](https://github.com/Biped-Potato/GPU-Softbody-Physics-2D) | 13 | C++ | 0.000 | search_github | OpenGL GPU Spring Mass Model Softbody Simulation |
| [Cardboy0/Cardboy0s-SACS](https://github.com/Cardboy0/Cardboy0s-SACS) | 13 | Python | 0.000 | search_github | Cardboy0's shapekey- and animation-compliant softbodies (... |
| [MHDante/UnitySoftbodies](https://github.com/MHDante/UnitySoftbodies) | 12 | C# | 0.000 | search_github | Implementation of softbody physics and deformation using... |
| [LukeSkyWalker01/UnitySoftbodySimulation](https://github.com/LukeSkyWalker01/UnitySoftbodySimulation) | 11 |  | 0.000 | search_github |  |
| [ashab015/Unity-Softbody-Cutting](https://github.com/ashab015/Unity-Softbody-Cutting) | 11 | C# | 0.000 | search_github | A Unity Engine implementation of Bullet Tetrahedral Cutting |
| [subprotocol/verlet-js](https://github.com/subprotocol/verlet-js) | 3792 | JavaScript | 0.000 | search_github | A simple Verlet physics engine written in javascript |
| [anuraghazra/Verly.js](https://github.com/anuraghazra/Verly.js) | 711 | JavaScript | 0.000 | search_github | :red_circle::wavy_dash::large_blue_circle::wavy_dash::bla... |
| [marichardson137/VerletIntegration](https://github.com/marichardson137/VerletIntegration) | 579 | C++ | 0.000 | search_github | A real-time particle simulation that uses Verlet Integration |
| [dmitrykurash/holocloth](https://github.com/dmitrykurash/holocloth) | 215 | TypeScript | 0.000 | search_github | Real-time holographic cloth design tool. Drape posters an... |
| [miketucker/svg-verlet.js](https://github.com/miketucker/svg-verlet.js) | 172 | JavaScript | 0.000 | search_github | A verlet-based physics library for SVG files written in C... |
| [anuraghazra/VerlyRangeSlider](https://github.com/anuraghazra/VerlyRangeSlider) | 137 | HTML | 0.000 | search_github | Range sliders with some verlet physics magic. |
| [jongallant/Unity-Verlet-Rope](https://github.com/jongallant/Unity-Verlet-Rope) | 132 | C# | 0.000 | search_github | Unity Rope Physics Simulator |
| [naelstrof/blender-jiggle-physics](https://github.com/naelstrof/blender-jiggle-physics) | 123 | Python | 0.000 | search_github | A fork of the Wiggle 2 addon with a verlet algorithm, foc... |
| [idgmatrix/pygame-physics](https://github.com/idgmatrix/pygame-physics) | 102 | Python | 0.000 | search_github | Simple Physics Simulation with Pygame |
| [guerrillacontra/html5-es6-physics-rope](https://github.com/guerrillacontra/html5-es6-physics-rope) | 101 | JavaScript | 0.000 | search_github | An interactive 2D (canvas) rope all made with ES6 and con... |
| [Sam1983Aing/ticket-tear](https://github.com/Sam1983Aing/ticket-tear) | 93 | TypeScript | 0.000 | search_github | A 3D ticket you can bend, flip and tear off. Verlet paper... |
| [alirezaft/UnityVerletRope](https://github.com/alirezaft/UnityVerletRope) | 71 | C# | 0.000 | search_github | Implementation of rope physics in Unity using Verlet inte... |
| [aromanro/SolarSystem](https://github.com/aromanro/SolarSystem) | 67 | C++ | 0.000 | search_github | A solar system simulator with Verlet, using OpenGL for di... |
| [Malaybhai11/web-slinger-pet](https://github.com/Malaybhai11/web-slinger-pet) | 67 | TypeScript | 0.000 | search_github | A tiny pixel-art web-slinging pet that lives on your land... |
| [esimov/cloth-physics](https://github.com/esimov/cloth-physics) | 50 | Go | 0.000 | search_github | Desktop application for cloth physics simulation using Gi... |
| [ManevilleF/bevy_verlet](https://github.com/ManevilleF/bevy_verlet) | 49 | Rust | 0.000 | search_github | Verlet physics plugin for bevy. |
| [Kevin-Kwan/Unity3D-FishingRodMotion](https://github.com/Kevin-Kwan/Unity3D-FishingRodMotion) | 49 | C# | 0.000 | search_github | An unpolished proof-of-concept attempt of implementing th... |
| [Josephbakulikira/Cloth-Simulation-With-python---Verlet-Integration](https://github.com/Josephbakulikira/Cloth-Simulation-With-python---Verlet-Integration) | 44 | Python | 0.000 | search_github |  |
| [Devination/VerletKha](https://github.com/Devination/VerletKha) | 41 | Haxe | 0.000 | search_github | A simple 2D Verlet physics engine written in Haxe and Kha... |
| [kirbysayshi/pocket-physics](https://github.com/kirbysayshi/pocket-physics) | 32 | TypeScript | 0.000 | search_github | Verlet physics extracted from pocket-ces demos |
| [polldo/verlet](https://github.com/polldo/verlet) | 31 | Go | 0.000 | search_github | build and animate objects according to verlet physics. pu... |
| [wolfenrain/physik](https://github.com/wolfenrain/physik) | 30 | Dart | 0.000 | search_github | A verlet integration based physics engine for Flame. |
| [Elij4hMartin/PseudoCablePhysics-For-Godot](https://github.com/Elij4hMartin/PseudoCablePhysics-For-Godot) | 28 | GDScript | 0.000 | search_github | This is a simple approximation of rope/cable physics for... |
| [UnrealXinda/VPS](https://github.com/UnrealXinda/VPS) | 22 | C++ | 0.000 | search_github | UE4 plugin using verlet particle system for physics simul... |
| [coffe789/Godot-2D-Cloth-and-Verlet-Physics-Simulator](https://github.com/coffe789/Godot-2D-Cloth-and-Verlet-Physics-Simulator) | 22 | GDScript | 0.000 | search_github |  |
| [softfab/tshirt](https://github.com/softfab/tshirt) | 17 | JavaScript | 0.000 | search_github | WIP sewing pattern maker - verlet physics constraint vect... |
| [pedromsferraz/PhysicsBasedClothAnimation](https://github.com/pedromsferraz/PhysicsBasedClothAnimation) | 16 | C++ | 0.000 | search_github | A 3D cloth animation created using Verlet Integration. |
| [geegaz/Unity-Workshop---Rope-physics](https://github.com/geegaz/Unity-Workshop---Rope-physics) | 15 | ShaderLab | 0.000 | search_github | A very simple rope simulation based on Verlet integration |
| [IsseW/physics](https://github.com/IsseW/physics) | 15 | Rust | 0.000 | search_github | verlet physics |
| [jbrettob/VerletIntegration](https://github.com/jbrettob/VerletIntegration) | 14 | C# | 0.000 | search_github | Example project of Verlet Integration in Unity3D with C#.... |

## Appendix B: Methodology

- **Phase 1: Intake** -- Parse deep-research output for GitHub URLs, paper references, and search keywords
- **Phase 2: Discovery** -- Multi-source search (GitHub repo search, Papers With Code, GitHub code search, direct URLs)
- **Phase 3: Scoring & Filtering** -- Composite score = relevance x 0.4 + quality x 0.35 + activity x 0.25; select top repos
- **Phase 4: Deep Dive** -- Shallow clone + deep code reading of top repos (architecture, algorithms, quality, reusability)
- **Phase 5: Cross-Repo Analysis** -- Comparison matrix, technique-to-code mapping, gap analysis
- **Phase 6: Integration Blueprint** -- Recommended architecture, reuse catalog, license compatibility, effort estimates
