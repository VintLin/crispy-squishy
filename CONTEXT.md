# Crispy Squishy Context

## Product Shape

Crispy Squishy is a browser-native 3D tactile simulator hosted at `/crispy-squishy/` on `vintlin.com`.

- **4 Shapes**: `Sugar Cube` (冰糖方块), `Berry Drop` (莓果糖滴), `Cheese Wedge` (芝士脆角), `Taro Puff` (芋泥糯团).
- **3 Finish Modes**: `Crispy` (脆壳 — thick 3D Voronoi glaze shell + plastic inner dough + 3D tumbling chips), `Sparkle` (细闪), and `Glass` (透亮).

## Architecture & Boundaries

- **Zero External Media**: All 3D geometry, surface details, clay bump textures, and audio (crispy cracks & soft knead) are procedurally generated at runtime in the browser.
- **Physics**: Low-resolution tetrahedral XPBD volumetric cage (`src/volumeMesh.js`, `src/xpbdSolver.js`) driving an embedded high-resolution surface mesh and a tightly bound 3D extruded Voronoi shell (`src/crispyShell.js`).
- **License**: MIT (`LICENSE`), with open-source attributions documented in `THIRD_PARTY_NOTICES.md`.
