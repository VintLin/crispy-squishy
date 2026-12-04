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
