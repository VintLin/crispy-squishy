# GregTJ/softbody-dynamics

## What it implements

`softbody.js` is a small forward-Euler spring-mass-damper simulation. Nodes integrate external forces, then integrate spring forces from their connected neighbors. The README describes a Hermite radial-basis approximation for the soft-body interior.

## Relevance

It demonstrates the smallest useful shape model and is easy to understand. It can serve as a prototype for pointer-driven deformation and spring damping.

## Limitations

Forward Euler needs conservative time steps and careful damping. The repository does not provide a persistent breakage model, area preservation, or shell-to-dough material transition.

## Verdict

Good teaching reference and possible test fixture. PBD is safer for the production interaction.
