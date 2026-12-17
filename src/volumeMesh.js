import { compilePhysicsSpec } from "./catalog";

const WEDGE_DIMPLES = [
  { axis: 2, u: -0.55, v: 0.38, radius: 0.23, depth: 0.24 },
  { axis: 2, u: 0.36, v: 0.22, radius: 0.25, depth: 0.25 },
  { axis: 2, u: -0.16, v: -0.46, radius: 0.2, depth: 0.22 },
  { axis: 2, u: 0.68, v: -0.48, radius: 0.14, depth: 0.16 },
  { axis: 1, u: -0.34, v: 0.42, radius: 0.2, depth: 0.21 },
  { axis: 1, u: 0.38, v: 0.62, radius: 0.17, depth: 0.19 },
  { axis: 1, u: 0.08, v: -0.3, radius: 0.15, depth: 0.18 },
];

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const SHAPE_SCALE = {
  "taro-puff": [1, 1, 1],
  "sugar-cube": [0.84, 1.04, 0.92],
  "berry-drop": [0.88, 1.24, 0.88],
  "cheese-wedge": [1.06, 0.68, 0.96],
  "caramel-pudding": [0.98, 0.92, 0.98],
  "kitty-paw": [1.02, 0.92, 0.52],
  tomato: [1.06, 1.04, 1.06],
  shrimp: [1.0, 0.58, 1.0],
  "fried-egg": [1.38, 0.38, 1.2],
  "strawberry-mochi": [1.04, 1.12, 1.04],
  croissant: [1.14, 1.06, 1.02],
  macaron: [1.08, 0.86, 1.08],
  chestnut: [1.06, 1.08, 0.94],
  "jelly-bear": [0.68, 1.3, 0.66],
};

const TET_PERMUTATIONS = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

export function spherifiedPoint(x, y, z, r) {
  const px = x * Math.sqrt(1 - (y * y) / 2 - (z * z) / 2 + (y * y * z * z) / 3);
  const py = y * Math.sqrt(1 - (z * z) / 2 - (x * x) / 2 + (z * z * x * x) / 3);
  const pz = z * Math.sqrt(1 - (x * x) / 2 - (y * y) / 2 + (x * x * y * y) / 3);
  return [px * r[0], r[1] * (py + 1) + 0.04, pz * r[2]];
}

export function mapShapePoint(x, y, z, r, shape = "sugar-cube") {
  if (shape === "taro-puff") {
    return spherifiedPoint(x, y, z, r);
  }

  const unit = spherifiedPoint(x, y, z, [1, 1, 1]);
  const sx = unit[0];
  const sy = unit[1] - 1.04;
  const sz = unit[2];

  if (shape === "berry-drop") {
    const taper = 1.12 - (0.7 * (sy + 1)) / 2;
    return [sx * r[0] * taper, (sy + 1) * r[1] + 0.04, sz * r[2] * taper];
  }

  if (shape === "caramel-pudding") {
    // Tapered pudding dome with subtle scalloped flutes around the waist
    const t = (y + 1) / 2;
    const angle = Math.atan2(sz, sx);
    const rho = Math.hypot(sx, sz);
    const flute = 1 + 0.035 * Math.cos(10 * angle) * Math.min(1, rho * 1.4) * (1 - t * 0.4);
    const profile = (1.16 - 0.34 * t) * flute;
    return [
      (x * 0.16 + sx * 0.84) * r[0] * profile,
      (y * 0.22 + sy * 0.78 + 1) * r[1] + 0.04,
      (z * 0.16 + sz * 0.84) * r[2] * profile,
    ];
  }

  if (shape === "kitty-paw") {
    // Broad padded palm + four rounded toe lobes sharing one continuous volume
    const px = x * Math.sqrt(Math.max(0, 1 - (y * y) / 2));
    const py = y * Math.sqrt(Math.max(0, 1 - (x * x) / 2));
    const rho = Math.hypot(px, py);
    const bx = 0.2 * x + 0.8 * px;
    const by = 0.2 * y + 0.8 * py;
    const t = (by + 1) / 2;
    const toes = [-0.66, -0.24, 0.24, 0.66].reduce(
      (sum, c) => sum + Math.exp(-(((bx - c) / 0.17) ** 2)),
      0
    );
    const bevel = 1 - 0.1 * z * z;
    return [
      bx * (0.8 + 0.2 * t) * bevel * r[0],
      (by + 0.44 * toes * t ** 5 + 1) * bevel * r[1] + 0.04,
      z * r[2] * Math.sqrt(Math.max(0.15, 1 - 0.55 * rho * rho)),
    ];
  }

  if (shape === "tomato") {
    const angle = Math.atan2(sz, sx);
    const rho = Math.hypot(sx, sz);
    const lobe = 1 + 0.045 * Math.cos(5 * angle) * Math.min(1, rho * 1.4) * (1 - 0.35 * sy * sy);
    const topDimple = 0.22 * Math.exp(-(rho * rho) / 0.14) * Math.max(0, sy) ** 2;
    const botDimple = 0.05 * Math.exp(-(rho * rho) / 0.12) * Math.max(0, -sy) ** 2;
    const py = sy - topDimple + botDimple;
    return [
      sx * r[0] * lobe,
      (py + 1) * r[1] + 0.04,
      sz * r[2] * lobe,
    ];
  }

  if (shape === "shrimp") {
    // Diffeomorphic C-curved shrimp: planar cross-sections swept along a circular arc
    // Plump head (x = -1) tapering smoothly to tail (x = +1)
    const s = (x + 1) / 2;
    const py = y * Math.sqrt(Math.max(0, 1 - (z * z) / 2));
    const pz = z * Math.sqrt(Math.max(0, 1 - (y * y) / 2));
    const cap = Math.sqrt(Math.max(0.28, 1 - 0.68 * x * x));
    const taper = (1.14 - 0.56 * Math.pow(s, 1.25)) * cap;
    const segRipple = 1 + 0.042 * Math.cos(s * Math.PI * 8);
    const scaleSec = taper * segRipple;
    const theta = x * 1.08;
    const arcRadius = 1.12;
    const crossZ = 0.42 * scaleSec;
    const rad = arcRadius + pz * crossZ;
    return [
      rad * Math.sin(theta),
      (py * scaleSec + 1.05) * r[1] + 0.04,
      rad * Math.cos(theta) - arcRadius * 0.55,
    ];
  }

  if (shape === "strawberry-mochi") {
    // Plump tall snow-white daifuku mochi cushion with subtle collar pleats cradling a narrower conical strawberry top
    const angle = Math.atan2(sz, sx);
    const rho = Math.hypot(sx, sz);
    const collarT = smoothstep(0.24, 0.5, sy);
    const collarPinch = 0.085 * Math.exp(-(((sy - 0.39) / 0.11) ** 2));
    const mochiBelly = 1.14 - 0.12 * smoothstep(-0.35, 0.38, sy);
    const berryTaper = 0.86 - 0.34 * smoothstep(0.38, 1.0, sy);
    const pleat =
      0.02 *
      Math.cos(6 * angle) *
      Math.exp(-(((sy - 0.28) / 0.2) ** 2)) *
      Math.min(1, rho * 1.4);
    const radial = mochiBelly * (1 - collarT) + berryTaper * collarT - collarPinch + pleat;
    const flatBottom = 0.14 * Math.max(0, -sy - 0.52) ** 2;
    const berryLift = 0.24 * Math.pow(smoothstep(0.34, 1.0, sy), 1.3);
    const py = sy + flatBottom + berryLift;
    return [
      sx * r[0] * radial,
      (py + 1.0) * r[1] * 0.88 + 0.04,
      sz * r[2] * radial,
    ];
  }

  if (shape === "croissant") {
    // Authentic French crescent croissant: swept along a C-arc with convex outer spine (-Z),
    // plump domed belly tapering to smoothly rounded curved horns, and 7 shingled spiral laminated pastry rolls.
    const py = y * Math.sqrt(Math.max(0, 1 - (z * z) / 2));
    const pz = z * Math.sqrt(Math.max(0, 1 - (y * y) / 2));
    const xDomed = 0.93 * x + 0.07 * sx;
    const theta = xDomed * 1.18;
    const arcRadius = 1.24;
    const taper = Math.pow(Math.max(0, 1 - 0.84 * x * x), 0.75);
    const centerCrown = 1 + 0.2 * Math.exp(-(x * x) / 0.14);

    // 7 shingled spiral pastry wraps: broad center roll + 3 stepped wraps per side
    const signX = Math.tanh(x * 5.0);
    const spiralOffset = (0.4 * pz + 0.12 * py) * signX;
    const phase = 6.0 * Math.PI * x - spiralOffset;
    const shingled = phase - 0.3 * Math.sin(phase) * signX;
    const puff = Math.pow(0.5 + 0.5 * Math.cos(shingled), 0.66);
    const topMask = 0.36 + 0.64 * smoothstep(-0.75, 0.25, py);
    const foldMod = 1 + topMask * (0.19 * puff - 0.085);

    const crossZ = 0.5 * taper * centerCrown * foldMod;
    const crossY = 0.56 * taper * centerCrown * foldMod;
    const rad = arcRadius - pz * crossZ;
    const baseLift = 0.04 + 0.055 * x * x;

    return [
      rad * Math.sin(theta) * (r[0] / 1.32),
      (py + 1) * crossY * r[1] + baseLift,
      0.86 - rad * Math.cos(theta) * (r[2] / 1.06),
    ];
  }

  if (shape === "macaron") {
    // Classic Parisian macaron: silky smooth arched top & bottom shells, delicate bubbly ruffled pied (lace feet),
    // and a plump tucked buttercream sandwich band.
    const px = x * Math.sqrt(Math.max(0, 1 - (z * z) / 2));
    const pz = z * Math.sqrt(Math.max(0, 1 - (x * x) / 2));
    const rho = Math.hypot(px, pz);
    const angle = Math.atan2(pz, px);
    const ay = Math.abs(y);

    // Smooth shell shoulder tapering seamlessly into the arched dome
    const domeT = smoothstep(0.44, 1.0, ay);
    const domeRad = 1.0 - 0.17 * Math.pow(domeT, 1.65);

    // Delicate irregular bubbly Parisian pied feet localized strictly at ay ∈ [0.23, 0.46]
    const footBand = Math.exp(-(((ay - 0.35) / 0.085) ** 2));
    const lace =
      0.017 * Math.sin(18 * angle) +
      0.011 * Math.cos(27 * angle + 1.1) +
      0.008 * Math.sin(11 * angle - 0.7);
    const footFlare = footBand * (0.044 + lace * Math.min(1, rho * 1.2));

    const creamBand = Math.exp(-((ay / 0.19) ** 2));
    const creamCrease = Math.exp(-(((ay - 0.21) / 0.06) ** 2));
    const creamProfile =
      -0.095 * creamCrease + 0.032 * Math.exp(-((ay / 0.09) ** 2)) - 0.045 * creamBand;

    const radial = domeRad + footFlare + creamProfile;
    const capProfile = Math.sqrt(Math.max(0.08, 1 - 0.78 * rho * rho));
    const yOut =
      y >= 0
        ? y * 0.78 + y * y * 0.34 * capProfile
        : y * 0.78 - y * y * 0.14 * capProfile;

    return [
      px * r[0] * radial,
      (yOut + 0.92) * r[1] + 0.04,
      pz * r[2] * radial,
    ];
  }

  if (shape === "chestnut") {
    // Onion/teardrop roasted chestnut: plump low belly, gently flattened back, crisp pointed apex,
    // broad matte hilum base, and a subtle front roasted smile split.
    const t = (sy + 1) / 2;
    const tipTaper = 1.14 - 0.64 * Math.pow(t, 1.35);
    const baseTaper = 1 - 0.1 * Math.pow(Math.max(0, -sy - 0.35), 1.5);
    const radial = tipTaper * baseTaper;

    // Subtle authentic D-curve (plumper belly in +Z, flatter back in -Z)
    const zAsym = 0.96 + 0.08 * Math.tanh(sz * 1.8);

    // Subtle front roasted split indentation ("开口笑") localized to the front outer surface
    const crackLine = 0.06 - 0.14 * sx * sx;
    const crackDist = Math.abs(sy - crackLine);
    const crackSpan = 1 - smoothstep(0.42, 0.7, Math.abs(sx));
    const frontSurface = Math.max(0, z) ** 3;
    const crackIndent = 1 - 0.065 * Math.exp(-((crackDist / 0.085) ** 2)) * crackSpan * frontSurface;

    const flatBase = 0.12 * Math.max(0, -sy - 0.5) ** 2;
    const tipLift = 0.24 * Math.pow(Math.max(0, sy), 2.1);
    const py = sy + flatBase + tipLift;

    return [
      sx * r[0] * radial,
      (py + 1.0) * r[1] * 0.92 + 0.04,
      sz * zAsym * radial * crackIndent * r[2],
    ];
  }

  if (shape === "jelly-bear") {
    // Upright seated Haribo-style gummy bear: two round standing ears on a round ball head,
    // clear neck waist, protruding bear snout, stubby rounded front arms, plump tummy, and seated hind paws.
    const px = x * Math.sqrt(Math.max(0, 1 - (y * y) / 2));
    const py = y * Math.sqrt(Math.max(0, 1 - (x * x) / 2));
    const bx = 0.16 * x + 0.84 * px;
    const by = 0.16 * y + 0.84 * py;
    const t = (by + 1) / 2;

    const earL = Math.exp(-(((bx + 0.52) / 0.21) ** 2));
    const earR = Math.exp(-(((bx - 0.52) / 0.21) ** 2));
    const ears = earL + earR;

    // Round ball head with clean neck waist and gently rounded cheeks
    const headProfile = 0.9 - 0.12 * smoothstep(0.55, 1.0, by);
    const neckPinch = 0.22 * Math.exp(-(((by - 0.14) / 0.13) ** 2));
    const headCheeks = 0.06 * Math.exp(-(((by - 0.46) / 0.2) ** 2));
    const armFlank = 0.14 * Math.exp(-(((by + 0.1) / 0.18) ** 2));
    const hipWidth = 0.12 * Math.exp(-(((by + 0.62) / 0.26) ** 2));
    const widthScale = headProfile - neckPinch + headCheeks + armFlank + hipWidth;

    const earRise = 0.34 * ears * Math.pow(t, 5);
    const bevel = 1 - 0.1 * z * z;

    const baseZ = Math.sqrt(Math.max(0.24, 1 - 0.46 * (bx * bx * 0.78 + by * by * 0.52)));
    const earThin = 1 - 0.28 * ears * Math.pow(t, 4);
    const front = Math.max(0, z) ** 2;
    const muzzle = 0.3 * Math.exp(-((bx / 0.24) ** 2 + ((by - 0.42) / 0.16) ** 2));
    const arms =
      0.24 *
      (Math.exp(-(((bx + 0.6) / 0.21) ** 2 + ((by + 0.08) / 0.18) ** 2)) +
        Math.exp(-(((bx - 0.6) / 0.21) ** 2 + ((by + 0.08) / 0.18) ** 2)));
    const belly = 0.24 * Math.exp(-((bx / 0.48) ** 2 + ((by + 0.38) / 0.3) ** 2));
    const feet =
      0.38 *
      (Math.exp(-(((bx + 0.48) / 0.24) ** 2 + ((by + 0.78) / 0.19) ** 2)) +
        Math.exp(-(((bx - 0.48) / 0.24) ** 2 + ((by + 0.78) / 0.19) ** 2)));

    return [
      bx * widthScale * bevel * r[0],
      (by + earRise + 1) * 0.86 * bevel * r[1] + 0.04,
      (z * baseZ * earThin + front * (muzzle + arms + belly + feet)) * r[2],
    ];
  }

  if (shape === "fried-egg") {
    const px = x * Math.sqrt(Math.max(0, 1 - (z * z) / 2));
    const pz = z * Math.sqrt(Math.max(0, 1 - (x * x) / 2));
    const rho = Math.hypot(px, pz);
    const angle = Math.atan2(pz, px);
    const edgeWave =
      1 +
      (0.08 * Math.sin(3 * angle + 0.5) + 0.04 * Math.cos(5 * angle - 0.8)) *
        Math.min(1, rho * 1.1);
    const t = (y + 1) / 2;
    const yolkDome = 1.72 * Math.exp(-(rho * rho) / 0.17) * t ** 3;
    const thickness = Math.sqrt(Math.max(0.22, 1 - 0.52 * rho * rho));
    return [
      px * r[0] * edgeWave,
      (y * thickness + yolkDome + 1.02) * r[1] + 0.04,
      pz * r[2] * edgeWave,
    ];
  }

  const round = shape === "cheese-wedge" ? 0.14 : 0.35;
  const p = [
    (x * (1 - round) + sx * round) * r[0],
    (y * (1 - round) + sy * round + 1) * r[1] + 0.04,
    (z * (1 - round) + sz * round) * r[2],
  ];

  if (shape === "cheese-wedge") {
    p[0] *= 0.18 + (0.82 * (z + 1)) / 2;
    for (const dimple of WEDGE_DIMPLES) {
      const u = x;
      const v = dimple.axis === 1 ? z : y;
      const dist = ((u - dimple.u) ** 2 + (v - dimple.v) ** 2) / dimple.radius ** 2;
      p[dimple.axis] -=
        dimple.depth *
        r[dimple.axis] *
        Math.exp(-dist * 2) *
        (((dimple.axis === 1 ? y : z) + 1) / 2) ** 4;
    }
  }

  return p;
}

export function signedVolume(p, a, b, c, d) {
  a *= 3;
  b *= 3;
  c *= 3;
  d *= 3;
  const bx = p[b] - p[a];
  const by = p[b + 1] - p[a + 1];
  const bz = p[b + 2] - p[a + 2];
  const cx = p[c] - p[a];
  const cy = p[c + 1] - p[a + 1];
  const cz = p[c + 2] - p[a + 2];
  const dx = p[d] - p[a];
  const dy = p[d + 1] - p[a + 1];
  const dz = p[d + 2] - p[a + 2];
  return (bx * (cy * dz - cz * dy) + by * (cz * dx - cx * dz) + bz * (cx * dy - cy * dx)) / 6;
}

export function generateVolumeCage(spec, cells = 5, shape = "sugar-cube") {
  const scale = SHAPE_SCALE[shape] ?? SHAPE_SCALE["sugar-cube"];
  const radii = compilePhysicsSpec(spec).radii.map((v, a) => v * scale[a]);
  const n = cells + 1;
  const count = n ** 3;
  const rest = new Float64Array(count * 3);
  const logical = new Float64Array(count * 3);
  const inverseMass = new Float64Array(count).fill(1);
  const id = (x, y, z) => x + n * (y + n * z);

  for (let z = 0; z < n; z += 1) {
    for (let y = 0; y < n; y += 1) {
      for (let x = 0; x < n; x += 1) {
        const i = id(x, y, z);
        const q = [(2 * x) / cells - 1, (2 * y) / cells - 1, (2 * z) / cells - 1];
        logical.set(q, i * 3);
        rest.set(mapShapePoint(q[0], q[1], q[2], radii, shape), i * 3);
      }
    }
  }

  for (let i = 0; i < count; i += 1) {
    if (rest[i * 3 + 1] < 0.04 + radii[1] * 0.16) {
      inverseMass[i] = 0;
    }
  }

  const ts = [];
  const vs = [];
  const edgeSet = new Set();

  for (let z = 0; z < cells; z += 1) {
    for (let y = 0; y < cells; y += 1) {
      for (let x = 0; x < cells; x += 1) {
        for (const order of TET_PERMUTATIONS) {
          const q = [x, y, z];
          const verts = [id(q[0], q[1], q[2])];
          for (const axis of order) {
            q[axis] += 1;
            verts.push(id(q[0], q[1], q[2]));
          }
          let v = signedVolume(rest, verts[0], verts[1], verts[2], verts[3]);
          if (v * signedVolume(logical, verts[0], verts[1], verts[2], verts[3]) <= 0) {
            throw new Error("Folded procedural tetrahedron");
          }
          if (v < 0) {
            [verts[1], verts[2]] = [verts[2], verts[1]];
            v = -v;
          }
          if (!Number.isFinite(v) || v < 1e-7) {
            throw new Error("Degenerate procedural tetrahedron");
          }
          ts.push(...verts);
          vs.push(v);
          for (let a = 0; a < 4; a += 1) {
            for (let b = a + 1; b < 4; b += 1) {
              edgeSet.add([verts[a], verts[b]].sort((m, k) => m - k).join(","));
            }
          }
        }
      }
    }
  }

  const edges = Uint16Array.from([...edgeSet].flatMap((k) => k.split(",").map(Number)));
  const lengths = new Float64Array(edges.length / 2);
  for (let e = 0; e < lengths.length; e += 1) {
    const a = edges[e * 2] * 3;
    const b = edges[e * 2 + 1] * 3;
    lengths[e] = Math.hypot(rest[a] - rest[b], rest[a + 1] - rest[b + 1], rest[a + 2] - rest[b + 2]);
  }

  return {
    rest,
    logical,
    inverseMass,
    tets: Uint16Array.from(ts),
    volumes: Float64Array.from(vs),
    edges,
    lengths,
    cells,
    radii,
    shape,
  };
}

export function createEmbeddedSurface(cage, subdivisions = 30) {
  const faceGrids = [];
  const rest = [];
  const logical = [];
  const indices = [];
  const map = new Map();
  const n = cage.cells + 1;
  const id = (p) => p[0] + n * (p[1] + n * p[2]);
  const gridPoint = (q) => q.map((v) => ((v + 1) * cage.cells) / 2);

  function vertex(q) {
    const key = q.map((v) => Math.round(v * subdivisions)).join(",");
    const found = map.get(key);
    if (found !== undefined) return found;
    const index = rest.length / 3;
    map.set(key, index);
    rest.push(...mapShapePoint(q[0], q[1], q[2], cage.radii, cage.shape));
    logical.push(...q);
    return index;
  }

  for (let axis = 0; axis < 3; axis += 1) {
    for (const sign of [-1, 1]) {
      const other = [0, 1, 2].filter((a) => a !== axis);
      const grid = [];
      for (let v = 0; v <= subdivisions; v += 1) {
        for (let u = 0; u <= subdivisions; u += 1) {
          const q = [0, 0, 0];
          q[axis] = sign;
          q[other[0]] = (u * 2) / subdivisions - 1;
          q[other[1]] = (v * 2) / subdivisions - 1;
          grid.push(vertex(q));
        }
      }
      faceGrids.push({ axis, sign, grid });
      for (let v = 0; v < subdivisions; v += 1) {
        for (let u = 0; u < subdivisions; u += 1) {
          const a = grid[u + (subdivisions + 1) * v];
          const b = grid[u + 1 + (subdivisions + 1) * v];
          const c = grid[u + (subdivisions + 1) * (v + 1)];
          const d = grid[u + 1 + (subdivisions + 1) * (v + 1)];
          if ((axis === 1 ? -1 : 1) * sign > 0) {
            indices.push(a, b, c, b, d, c);
          } else {
            indices.push(a, c, b, b, c, d);
          }
        }
      }
    }
  }

  const adjacent = Array.from({ length: rest.length / 3 }, () => new Set());
  for (let i = 0; i < indices.length; i += 3) {
    for (let a = 0; a < 3; a += 1) {
      for (let b = 0; b < 3; b += 1) {
        if (a !== b) adjacent[indices[i + a]].add(indices[i + b]);
      }
    }
  }

  let maps = adjacent.map((_, v) => {
    const g = gridPoint(Array.from(logical.slice(v * 3, v * 3 + 3)));
    const cell = g.map((val) => Math.min(cage.cells - 1, Math.floor(val)));
    const f = g.map((val, i) => val - cell[i]);
    const weightMap = new Map();
    for (let x = 0; x < 2; x += 1) {
      for (let y = 0; y < 2; y += 1) {
        for (let z = 0; z < 2; z += 1) {
          const weight = (x ? f[0] : 1 - f[0]) * (y ? f[1] : 1 - f[1]) * (z ? f[2] : 1 - f[2]);
          if (weight > 0) {
            weightMap.set(id([cell[0] + x, cell[1] + y, cell[2] + z]), weight);
          }
        }
      }
    }
    return weightMap;
  });

  for (let pass = 0; pass < 8; pass += 1) {
    maps = maps.map((own, v) => {
      const result = new Map();
      const add = (source, factor) => {
        for (const [node, weight] of source) {
          result.set(node, (result.get(node) ?? 0) + weight * factor);
        }
      };
      add(own, 0.5);
      for (const neighbor of adjacent[v]) {
        add(maps[neighbor], 0.5 / adjacent[v].size);
      }
      return result;
    });
  }

  const deformationOffsets = [0];
  const deformationNodes = [];
  const deformationWeights = [];
  for (const weightMap of maps) {
    const total = [...weightMap.values()].reduce((a, b) => a + b, 0);
    for (const [node, weight] of weightMap) {
      deformationNodes.push(node);
      deformationWeights.push(weight / total);
    }
    deformationOffsets.push(deformationNodes.length);
  }

  return {
    faceGrids,
    subdivisions,
    rest: Float32Array.from(rest),
    logical: Float32Array.from(logical),
    indices: Uint16Array.from(indices),
    deformationOffsets: Uint32Array.from(deformationOffsets),
    deformationNodes: Uint16Array.from(deformationNodes),
    deformationWeights: Float64Array.from(deformationWeights),
  };
}

export function embedSurface(cage, positions, surface, out) {
  const vertexCount = surface.rest.length / 3;
  for (let v = 0; v < vertexCount; v += 1) {
    const start = surface.deformationOffsets[v];
    const end = surface.deformationOffsets[v + 1];
    for (let axis = 0; axis < 3; axis += 1) {
      let delta = 0;
      for (let k = start; k < end; k += 1) {
        const p = surface.deformationNodes[k] * 3 + axis;
        delta += surface.deformationWeights[k] * (positions[p] - cage.rest[p]);
      }
      out[v * 3 + axis] = surface.rest[v * 3 + axis] + delta;
    }
  }
}

export function facePoint(surface, axis, sign, u, v) {
  const face = surface.faceGrids.find((f) => f.axis === axis && f.sign === sign);
  const n = surface.subdivisions;
  const gu = ((Math.max(-1, Math.min(1, u)) + 1) * n) / 2;
  const gv = ((Math.max(-1, Math.min(1, v)) + 1) * n) / 2;
  const x = Math.min(n - 1, Math.floor(gu));
  const y = Math.min(n - 1, Math.floor(gv));
  const fu = gu - x;
  const fv = gv - y;
  const a = face.grid[x + (n + 1) * y];
  const b = face.grid[x + 1 + (n + 1) * y];
  const c = face.grid[x + (n + 1) * (y + 1)];
  const d = face.grid[x + 1 + (n + 1) * (y + 1)];
  return fu + fv <= 1
    ? { nodes: [a, b, c], weights: [1 - fu - fv, fu, fv] }
    : { nodes: [b, d, c], weights: [1 - fv, fu + fv - 1, 1 - fu] };
}

export function cagePoint(cage, q) {
  const g = q.map((v) => ((v + 1) * cage.cells) / 2);
  const cell = g.map((v) => Math.min(cage.cells - 1, Math.max(0, Math.floor(v))));
  const f = g.map((v, i) => Math.max(0, Math.min(1, v - cell[i])));
  const n = cage.cells + 1;
  const id = (x, y, z) => x + n * (y + n * z);
  const nodes = [];
  const weights = [];
  for (let x = 0; x < 2; x += 1) {
    for (let y = 0; y < 2; y += 1) {
      for (let z = 0; z < 2; z += 1) {
        const w = (x ? f[0] : 1 - f[0]) * (y ? f[1] : 1 - f[1]) * (z ? f[2] : 1 - f[2]);
        if (w > 1e-6) {
          nodes.push(id(cell[0] + x, cell[1] + y, cell[2] + z));
          weights.push(w);
        }
      }
    }
  }
  return { nodes, weights };
}

export function sampleCagePoint(positions, point) {
  let x = 0;
  let y = 0;
  let z = 0;
  for (let k = 0; k < point.nodes.length; k += 1) {
    const idx = point.nodes[k] * 3;
    const w = point.weights[k];
    x += positions[idx] * w;
    y += positions[idx + 1] * w;
    z += positions[idx + 2] * w;
  }
  return [x, y, z];
}

export function surfacePoint(surface, q) {
  const p = surface.logical;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  for (let t = 0; t < surface.indices.length; t += 3) {
    const nodes = [surface.indices[t], surface.indices[t + 1], surface.indices[t + 2]];
    const [a, b, c] = nodes.map((v) => v * 3);
    const u = [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]];
    const v = [p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]];
    const w = [q[0] - p[a], q[1] - p[a + 1], q[2] - p[a + 2]];
    const uu = dot(u, u);
    const uv = dot(u, v);
    const vv = dot(v, v);
    const wu = dot(w, u);
    const wv = dot(w, v);
    const den = uu * vv - uv * uv;
    if (den < 1e-12) continue;
    const y = (vv * wu - uv * wv) / den;
    const z = (uu * wv - uv * wu) / den;
    const x = 1 - y - z;
    if (
      Math.min(x, y, z) < -1e-6 ||
      Math.hypot(w[0] - y * u[0] - z * v[0], w[1] - y * u[1] - z * v[1], w[2] - y * u[2] - z * v[2]) > 1e-5
    ) {
      continue;
    }
    return { nodes, weights: [x, y, z] };
  }
  return facePoint(surface, 1, 1, 0.2, 0.2);
}
