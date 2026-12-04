# anuraghazra/Verly.js

## What it implements

`src/Verly.js` owns a Canvas simulation loop with `update`, `render`, and `interact`. It creates entities from points and sticks. `createCloth` adds neighboring sticks and exposes a `tear` function that removes sticks when their distance exceeds a threshold.

## Relevance

The API shape is a good fit for the current Vite app. A single canvas, a small particle array, and an explicit frame loop can replace the current CSS-only deformation without adding a scene graph.

## Limitations

The tear example is threshold-based removal from a cloth. It does not model a broken shell mixing into a dough mass, so the irreversible state must be designed in our own layer.

## Verdict

Best reference for a small Canvas integration. MIT license is clear in the repository.
