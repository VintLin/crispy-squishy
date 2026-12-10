export const SQUISHY_COLLECTION = [
  {
    id: "jelly",
    shape: "cube",
    name: "Jelly cube",
    note: "Clear with glitter",
    color: "#87cdda",
    crispyShellColor: "#54c5de",
    crispyDoughColor: "#d6f5ff",
    crispyFractureColor: "#eefcff",
    face: false,
    defaultEffect: "crispy",
  },
  {
    id: "drop",
    shape: "drop",
    name: "Jelly Drop",
    note: "A sparkling teardrop with a soft rounded tip",
    color: "#92cde3",
    crispyShellColor: "#f27895",
    crispyDoughColor: "#ffe3ec",
    crispyFractureColor: "#fff4f8",
    face: false,
    defaultEffect: "crispy",
  },
  {
    id: "cheese",
    shape: "cheese",
    name: "Cheese",
    note: "A cheese wedge with little holes",
    color: "#f3be4d",
    crispyShellColor: "#ee9d20",
    crispyDoughColor: "#ffef9e",
    crispyFractureColor: "#fff8d6",
    face: false,
    defaultEffect: "crispy",
  },
  {
    id: "mochi",
    shape: "mochi",
    name: "Mochi",
    note: "The original little cloud",
    color: "#a996ee",
    crispyShellColor: "#9576ef",
    crispyDoughColor: "#f1e6ff",
    crispyFractureColor: "#faf6ff",
    face: true,
    defaultEffect: "crispy",
  },
];

export const SURFACE_EFFECTS = [
  { id: "crispy", label: "Crispy 脆皮" },
  { id: "glitter", label: "✦ Glitter" },
  { id: "clear", label: "Clear ✦" },
];

export const DEFAULT_SPEC = {
  version: 1,
  archetype: "mochi",
  proportions: { width: 1.18, height: 0.88, depth: 1.08 },
  color: "#87cdda",
  finish: "matte",
  softness: 0.84,
  compressibility: 0.78,
  recoverySeconds: 4.5,
  damping: 0.88,
};

export function compileSpec(spec) {
  const p = spec.proportions;
  const normalize = Math.cbrt(p.width * p.height * p.depth);
  return {
    radii: [
      (1.22 * p.width) / normalize,
      (0.92 * p.height) / normalize,
      (1.08 * p.depth) / normalize,
    ],
    edgeCompliance: 0.000002 + spec.softness ** 2 * 0.00012,
    volumeCompliance: 0.0000002 + spec.compressibility ** 2 * 0.00004,
    tetherCompliance: 0.000003 + spec.softness ** 2 * 0.00045,
    contactCompliance: 0.000025 + (1 - spec.softness) ** 2 * 0.0012,
    dampingRate: 3 + spec.damping * 32,
    memoryFraction: Math.min(0.98, 0.35 + spec.recoverySeconds * 0.14),
    recoveryTau: spec.recoverySeconds / Math.log(10),
    creepTau: 0.6,
    roughness: spec.finish === "matte" ? 0.83 : 0.48,
  };
}
