# Crispy Squishy Context

## Product Shape

Crispy Squishy is a browser-native 3D tactile simulator hosted at `/crispy-squishy/` on `vintlin.com`.

- **14 Shapes**: `Sugar Cube` (冰糖方块), `Berry Drop` (莓果糖滴), `Cheese Wedge` (芝士脆角), `Taro Puff` (芋泥糯团), `Caramel Pudding` (焦糖布蕾), `Kitty Paw` (奶油猫爪), `Tomato` (软糖番茄), `Shrimp` (蜜桃虾仁), `Fried Egg` (荷包蛋), `Strawberry Mochi` (草莓大福), `Butter Croissant` (黄油可颂), `Cloud Macaron` (云朵马卡龙), `Roasted Chestnut` (糖炒栗子), `Jelly Bear` (果冻小熊).
- **3 Finish Modes**: `Crispy` (脆壳 — thick 3D Voronoi glaze shell + plastic inner dough + 3D tumbling chips), `Sparkle` (细闪), and `Glass` (透亮).

## Architecture & Boundaries

- **Zero External Media**: All 3D geometry, surface details, clay bump textures, and audio (crispy cracks & soft knead) are procedurally generated at runtime in the browser.
- **Physics**: Low-resolution tetrahedral XPBD volumetric cage (`src/volumeMesh.js`, `src/xpbdSolver.js`) driving an embedded high-resolution surface mesh and a tightly bound 3D extruded Voronoi shell (`src/crispyShell.js`).
- **License**: MIT (`LICENSE`), with open-source attributions documented in `THIRD_PARTY_NOTICES.md`.

## Adding or Editing a Shape

1. **Files to update**: `src/catalog.js` (metadata + colors) → `src/volumeMesh.js` (`SHAPE_SCALE` + `mapShapePoint`) → `src/squishyStage.js` (per-vertex colors via `getShapeColorFn` and/or surface-anchored `foodDetails`) → `src/components/ShapeGlyph.jsx` (SVG thumbnail) → `CONTEXT.md` / `README.md` / `README.zh-CN.md`.
2. **Coordinate system**: Squishy bodies rest on the table plane at `y >= 0.04` (vertical center around `y ≈ r[1] + 0.04`), never centered at `y = 0`.
3. **Topology invariant**: `mapShapePoint` must preserve positive Jacobian across the `5×5×5` tetrahedral cage (no self-intersection or inverted tets). Verify with `npm run check`.
4. **Crispy glaze offset**: `CrispyShell` extrudes `~0.054` along surface normals. Multi-color markings (e.g. shrimp stripes, fried-egg yolk) should be passed via `colorAt` to `CrispyShell` and applied to `geometry.attributes.color` in `sparkle`/`glass` modes.
