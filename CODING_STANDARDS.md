# Crispy Squishy Coding Standards (Review Checklist)

Mechanical checks (tetrahedral topology, floor clearance, catalog/glyph parity, production build) are enforced by `npm run check && npm run build`. This document covers judgement calls for code review.

## 3D Geometry & Tactile Consistency

- **Deformable attachments only**: Any 3D detail attached to a squishy (`foodDetails`, `surfaceFX`, decals) must bind to live deformed XPBD cage or surface vertices (e.g. via `facePoint` + live vertex positions/normals) rather than static rest radii.
- **Three-mode visibility**: Every shape and its defining features must remain recognizable in all three finish modes (`crispy`, `sparkle`, `glass`). Remember `CrispyShell` extrudes an opaque glaze layer (~`0.054` outward along normals) over the surface mesh; multi-color surface patterns should use per-vertex coloring in both `CrispyShell` and `SquishyStage`.
- **Copy & glyph parity**: `src/catalog.js` `note` text and `src/components/ShapeGlyph.jsx` thumbnails must match the actual 3D silhouette and colorway.
