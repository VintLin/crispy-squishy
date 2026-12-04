// Shape catalogue: shell material, dough filling, crumb palette and the small
// decorations that make each squishy recognisable. Pure data + pure helpers so
// the node verification script can import it without three.js.

const FACE_AXES = [0, 1, 2];

function facePoint(axis, sign, u, v) {
  const other = FACE_AXES.filter((candidate) => candidate !== axis);
  const q = [0, 0, 0];
  q[axis] = sign;
  q[other[0]] = u;
  q[other[1]] = v;
  return q;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const SHAPES = [
  {
    id: "rice-cake",
    physics: "rice",
    emoji: "🍘",
    name: { zh: "脆米团", en: "Rice puff" },
    note: { zh: "轻轻一捏，先脆后软。", en: "Crisp first, soft after." },
    color: "#f3ba65",
    colorDark: "#b7683c",
    highlight: "#fff1c9",
    face: "·ᴗ·",
    shell: {
      color: "#e8a34a",
      inner: "#b06a2c",
      rim: "#f6cf8d",
      roughness: 0.46,
      clearcoat: 0.62,
      clearcoatRoughness: 0.32,
      thickness: 0.085,
    },
    dough: { color: "#fff4dc", roughness: 0.82 },
    crumbs: ["#e8a34a", "#f6cf8d", "#c88038"],
    speckle: "#d99a4e",
    crackPitch: 1.0,
  },
  {
    id: "strawberry",
    physics: "strawberry",
    emoji: "🍓",
    name: { zh: "草莓软糖", en: "Berry gummy" },
    note: { zh: "圆滚滚的果香外壳。", en: "A round berry shell." },
    color: "#f7837c",
    colorDark: "#9d3f56",
    highlight: "#ffd6b7",
    face: "˶ᵔ ᵕ ᵔ˶",
    shell: {
      color: "#ee5f66",
      inner: "#a8334b",
      rim: "#ffb3a8",
      roughness: 0.24,
      clearcoat: 0.9,
      clearcoatRoughness: 0.16,
      thickness: 0.075,
    },
    dough: { color: "#ffd9de", roughness: 0.7 },
    crumbs: ["#ee5f66", "#ff9aa0", "#c2415a"],
    speckle: "#e2556a",
    crackPitch: 1.15,
  },
  {
    id: "bear",
    physics: "bear",
    emoji: "🐻",
    name: { zh: "焦糖小熊", en: "Caramel bear" },
    note: { zh: "耳朵会随着压力摇晃。", en: "Its ears wobble with pressure." },
    color: "#c98158",
    colorDark: "#704239",
    highlight: "#f7d59f",
    face: "ᵔᴥᵔ",
    shell: {
      color: "#b9693f",
      inner: "#7c4530",
      rim: "#eab98a",
      roughness: 0.52,
      clearcoat: 0.48,
      clearcoatRoughness: 0.4,
      thickness: 0.09,
    },
    dough: { color: "#f6dcae", roughness: 0.84 },
    crumbs: ["#b9693f", "#eab98a", "#8e4c31"],
    speckle: "#a85f38",
    crackPitch: 0.9,
  },
  {
    id: "cream-bun",
    physics: "cream",
    emoji: "🥯",
    name: { zh: "奶油圈圈", en: "Cream ring" },
    note: { zh: "软软的中心正在回弹。", en: "The soft center bounces back." },
    color: "#d9a77b",
    colorDark: "#765047",
    highlight: "#fff0c9",
    face: "◡̈",
    shell: {
      color: "#d39a63",
      inner: "#96683f",
      rim: "#f8dcae",
      roughness: 0.4,
      clearcoat: 0.72,
      clearcoatRoughness: 0.24,
      thickness: 0.08,
    },
    dough: { color: "#fffaf0", roughness: 0.62 },
    crumbs: ["#d39a63", "#f8dcae", "#b07d4c"],
    speckle: "#c98d55",
    crackPitch: 1.05,
  },
];

const INK = "#46302a";
const BLUSH = "#f59aa0";

function faceFeatures(scale = 1) {
  return [
    { q: facePoint(2, 1, -0.3, 0.14), scale: [0.05 * scale, 0.062 * scale, 0.03], color: INK, offset: 0.012 },
    { q: facePoint(2, 1, 0.3, 0.14), scale: [0.05 * scale, 0.062 * scale, 0.03], color: INK, offset: 0.012 },
    { q: facePoint(2, 1, 0, -0.06), scale: [0.085 * scale, 0.034 * scale, 0.03], color: INK, offset: 0.012 },
    { q: facePoint(2, 1, -0.56, -0.06), scale: [0.085 * scale, 0.055 * scale, 0.02], color: BLUSH, offset: 0.008 },
    { q: facePoint(2, 1, 0.56, -0.06), scale: [0.085 * scale, 0.055 * scale, 0.02], color: BLUSH, offset: 0.008 },
  ];
}

function scatter(rand, count, axis, sign, spread, build) {
  const list = [];
  for (let index = 0; index < count; index += 1) {
    const u = (rand() * 2 - 1) * spread;
    const v = (rand() * 2 - 1) * spread;
    list.push(build(facePoint(axis, sign, u, v), index));
  }
  return list;
}

/**
 * Decorations are anchored to shell surface vertices so they follow the
 * deformation and fall off together with the shell once it ruptures.
 */
export function buildDecorations(shapeId, seed = 7) {
  const rand = mulberry32(seed);
  const decorations = [];
  const push = (item) => decorations.push(item);

  if (shapeId === "rice-cake") {
    scatter(rand, 20, 1, 1, 0.72, (q) => push({
      q,
      scale: [0.05 + rand() * 0.02, 0.022, 0.028 + rand() * 0.012],
      color: rand() > 0.35 ? "#fff3cf" : "#f7d59f",
      offset: 0.006,
      spin: rand() * Math.PI,
    }));
    scatter(rand, 8, 0, 1, 0.6, (q) => push({
      q,
      scale: [0.02, 0.026, 0.05],
      color: "#fff3cf",
      offset: 0.006,
      spin: rand() * Math.PI,
    }));
    scatter(rand, 8, 0, -1, 0.6, (q) => push({
      q,
      scale: [0.02, 0.026, 0.05],
      color: "#f7d59f",
      offset: 0.006,
      spin: rand() * Math.PI,
    }));
    faceFeatures(1).forEach(push);
  } else if (shapeId === "strawberry") {
    for (const axis of [0, 2]) {
      for (const sign of [-1, 1]) {
        scatter(rand, 9, axis, sign, 0.7, (q) => push({
          q,
          scale: [0.026, 0.04, 0.02],
          color: "#ffe9a8",
          offset: 0.006,
          spin: 0,
        }));
      }
    }
    for (let leaf = 0; leaf < 6; leaf += 1) {
      const angle = (leaf / 6) * Math.PI * 2;
      push({
        q: [Math.cos(angle) * 0.34, 1, Math.sin(angle) * 0.34],
        scale: [0.17, 0.035, 0.075],
        color: leaf % 2 ? "#5fa052" : "#4c8b45",
        offset: 0.016,
        spin: angle,
      });
    }
    push({ q: [0, 1, 0], scale: [0.09, 0.06, 0.09], color: "#4c8b45", offset: 0.03, spin: 0 });
    faceFeatures(0.95).forEach(push);
  } else if (shapeId === "bear") {
    for (const sign of [-1, 1]) {
      push({ q: [sign * 0.6, 1, 0.05], scale: [0.14, 0.045, 0.14], color: "#f7d59f", offset: 0.014, spin: 0 });
      push({ q: [sign * 0.6, 1, 0.05], scale: [0.085, 0.05, 0.085], color: "#e59a8b", offset: 0.022, spin: 0 });
    }
    push({ q: facePoint(2, 1, 0, -0.12), scale: [0.21, 0.15, 0.07], color: "#f7d59f", offset: 0.012, spin: 0 });
    push({ q: facePoint(2, 1, 0, -0.02), scale: [0.065, 0.048, 0.04], color: INK, offset: 0.05, spin: 0 });
    push({ q: facePoint(2, 1, -0.3, 0.2), scale: [0.05, 0.062, 0.03], color: INK, offset: 0.012, spin: 0 });
    push({ q: facePoint(2, 1, 0.3, 0.2), scale: [0.05, 0.062, 0.03], color: INK, offset: 0.012, spin: 0 });
    push({ q: facePoint(2, 1, -0.6, -0.08), scale: [0.09, 0.058, 0.02], color: BLUSH, offset: 0.008, spin: 0 });
    push({ q: facePoint(2, 1, 0.6, -0.08), scale: [0.09, 0.058, 0.02], color: BLUSH, offset: 0.008, spin: 0 });
  } else {
    push({ q: [0, 1, 0], scale: [0.3, 0.17, 0.3], color: "#fffaf0", offset: 0.02, spin: 0 });
    push({ q: [0.16, 1, 0.1], scale: [0.16, 0.13, 0.16], color: "#fff3d9", offset: 0.05, spin: 0 });
    push({ q: [-0.14, 1, -0.12], scale: [0.14, 0.12, 0.14], color: "#fff3d9", offset: 0.05, spin: 0 });
    const sprinkleColors = ["#f7837c", "#7fc8f8", "#ffd166", "#b8e986", "#c9a7f5"];
    scatter(rand, 16, 1, 1, 0.78, (q, index) => push({
      q,
      scale: [0.055, 0.022, 0.022],
      color: sprinkleColors[index % sprinkleColors.length],
      offset: 0.008,
      spin: rand() * Math.PI,
    }));
    faceFeatures(1).forEach(push);
  }

  return decorations;
}

export function shapeById(id) {
  return SHAPES.find((shape) => shape.id === id) ?? SHAPES[0];
}

export { SHAPES, facePoint };
