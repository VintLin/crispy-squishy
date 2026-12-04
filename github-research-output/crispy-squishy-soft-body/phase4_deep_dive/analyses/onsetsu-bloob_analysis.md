# onsetsu/bloob

## What it implements

Bloob models a 2D body as boundary point masses. `lib/physics/body.js` builds the point-mass boundary and attaches spring and pressure systems. `lib/physics/springphysics.js` supports edge springs, internal springs and shape matching. `lib/physics/pressurephysics.js` computes a polygon area-like volume and pushes boundary points along cached normals.

## Relevance

The pressure plus spring split maps well to a soft dough interior and a flexible shell. The shape-matching system can provide a gentle memory of the original form before the shell ruptures.

## Integration assessment

The source uses an older AMD module layout and a broad game-engine architecture. It is better treated as an algorithm reference than as a dependency. The pressure implementation also needs careful review before reuse because the constructor iterates `body._boundaryCount.length`, while the body stores a numeric boundary count.

## Verdict

Useful for understanding spring, pressure, and shape-matching layers. Do not import the full engine.
