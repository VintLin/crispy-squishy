# holtsetio/softbodies

## What it implements

The project uses Three.js WebGPURenderer, TSL, tetrahedral geometry, and a GPU FEM solver. `SoftbodyInstance` builds vertices and tetrahedra. `FEMPhysics` packs tetrahedral and vertex data into structured GPU buffers and runs compute kernels.

## Relevance

It demonstrates a high-end route for volumetric dough and realistic material deformation.

## Limitations

Tetrahedral modeling, WebGPU compute, GPU buffers, and 3D assets are far beyond the current interaction scope. It also does not directly model a breakable shell.

## Verdict

Useful only if the project later becomes a 3D volumetric experiment.
