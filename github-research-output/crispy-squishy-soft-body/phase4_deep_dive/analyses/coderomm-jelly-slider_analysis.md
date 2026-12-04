# coderomm/jelly-slider

## What it implements

The project uses TypeGPU, WebGPU, signed-distance-field rendering, and physics-based animation. It exposes a canvas-oriented `initJellySlider` API and requires WebGPU support.

## Relevance

The SDF approach can produce a clean seamless soft surface and attractive material deformation. It does not provide the shell fracture and persistent particle mixing we need.

## Limitations

WebGPU support, shader authoring, and the Next.js/TypeGPU stack are a large dependency jump for this small static site.

## Verdict

Keep as a future rendering reference. Do not add it to the first implementation.
