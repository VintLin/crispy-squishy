# Crispy squishy soft-body research intake

## Product definition

The simulator models a reusable object with a thin crispy shell and a dough-like interior. Its use is irreversible within one session.

```text
intact shell → shell rupture → repeated kneading → crushed shell mixed into dough → dense lump
```

The visual and interaction target is a local material transformation. The object should accumulate deformation and lose its original shell structure as the user keeps kneading it.

## Research questions

- Which browser-friendly implementations simulate soft-body deformation or jelly-like motion with inspectable source code?
- Which projects model particles, springs, constraints, or deformable meshes without requiring a full 3D engine?
- Which libraries can support a persistent one-way material state and pointer-driven interaction?
- Does the project need Three.js, or would a 2D canvas and a small custom solver provide a better first release?

## Seed references

- `https://pet-the-cat.pages.dev/` for a single large interactive stage and a compact option row.
- `https://crinklet.com/` for the crispy shell, crack, crunch, and soft-center product language.
- `https://vintlin.com/lifecount/` for a restrained solid-color page treatment.

## Search plan

Searches cover soft-body physics, Verlet and spring meshes, deformable WebGL objects, jelly interactions, canvas particle solvers, and browser game implementations. Candidates will be filtered for browser fit, readable source, license clarity, and usefulness for a persistent irreversible state.
