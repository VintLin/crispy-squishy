# Crispy Squishy context

## Product shape

This is a small static web experiment for a crispy squishy simulator. The public route is `/crispy-squishy/` so it can be hosted beside LifeCount under `vintlin.com`.

## Interaction contract

- Pressing or dragging the main object enters `pressing`.
- Moving far enough from the center reaches `cracked`, which shows crack lines, particles and a short sound.
- Releasing enters `released` and returns to `idle` after the squishy settles.
- The keyboard uses Space or Enter for the same press/release flow.

## Local boundaries

The current direction uses Three.js for the 3D renderer and a project-specific low-resolution PBD solver for the shell and dough. It does not upload interaction data or depend on a backend.
