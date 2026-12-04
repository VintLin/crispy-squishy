# Analysis report

## Main finding

The product is a 2D material-state simulation with a one-way phase transition. A full 3D engine does not remove the need to define that transition.

## Recommended model

Use three particle groups.

- Shell particles form a perimeter ring with breakable distance constraints.
- Dough particles form a low-resolution interior lattice with cohesion constraints.
- Crumb particles detach from the shell when a local strain threshold is crossed, then become dough particles after a short mixing interval.

The session state can be represented as `intact`, `rupturing`, `crumbled`, `kneading`, and `merged`. The state only moves forward. Reset remains an explicit user action that creates a new piece.

## Why Three.js is deferred

The current site needs one object, one camera, and a flat page. Three.js would add a renderer and scene model but leave the custom 2D solver and irreversible state untouched. Canvas or SVG gives faster iteration, clearer state inspection, and lower compatibility risk. Three.js should be revisited for a 3D product direction.

## Candidate reuse

Reuse concepts and small algorithms from MIT-licensed `Verly.js` and `Floaty`. Treat `ticket-tear` as a state-machine reference pending license review. Do not copy the full engines or bring in their build systems.
