export const SQUISHY_CATALOG = [
  {
    id: "sugar-cube",
    shape: "sugar-cube",
    name: "冰糖方块",
    enName: "Sugar Cube",
    note: "冰蓝糖衣脆壳，内芯冰沙浅蓝",
    color: "#76cde0",
    crispyShellColor: "#54c5de",
    crispyDoughColor: "#d6f5ff",
    crispyFractureColor: "#eefcff",
    hasFace: false,
  },
  {
    id: "berry-drop",
    shape: "berry-drop",
    name: "莓果糖滴",
    enName: "Berry Drop",
    note: "草莓粉脆壳，内芯樱花奶昔",
    color: "#f08ea6",
    crispyShellColor: "#f27895",
    crispyDoughColor: "#ffe3ec",
    crispyFractureColor: "#fff4f8",
    hasFace: false,
  },
  {
    id: "cheese-wedge",
    shape: "cheese-wedge",
    name: "芝士脆角",
    enName: "Cheese Wedge",
    note: "焦糖金脆壳，带自然凹孔与奶油内芯",
    color: "#f2bd4e",
    crispyShellColor: "#ee9d20",
    crispyDoughColor: "#ffef9e",
    crispyFractureColor: "#fff8d6",
    hasFace: false,
  },
  {
    id: "taro-puff",
    shape: "taro-puff",
    name: "芋泥糯团",
    enName: "Taro Puff",
    note: "香芋紫糖衣，软糯奶白内芯",
    color: "#a792ed",
    crispyShellColor: "#9576ef",
    crispyDoughColor: "#f1e6ff",
    crispyFractureColor: "#faf6ff",
    hasFace: true,
  },
  {
    id: "caramel-pudding",
    shape: "caramel-pudding",
    name: "焦糖布蕾",
    enName: "Caramel Pudding",
    note: "焦糖琥珀脆壳，嫩滑奶黄布丁内芯",
    color: "#f4cb6a",
    crispyShellColor: "#c86d28",
    crispyDoughColor: "#fff2ba",
    crispyFractureColor: "#ffefd0",
    hasFace: false,
  },
  {
    id: "kitty-paw",
    shape: "kitty-paw",
    name: "奶油猫爪",
    enName: "Kitty Paw",
    note: "软萌四趾肉垫，蜜桃粉脆壳与奶油内芯",
    color: "#f6b9c8",
    crispyShellColor: "#f08ca4",
    crispyDoughColor: "#fff0f4",
    crispyFractureColor: "#fff8fa",
    hasFace: false,
  },
];

export const FINISH_MODES = [
  { id: "crispy", label: "脆壳", enLabel: "Crispy" },
  { id: "sparkle", label: "细闪", enLabel: "Sparkle" },
  { id: "glass", label: "透亮", enLabel: "Glass" },
];

export const INCLUSION_MODES = [
  { id: "none", label: "无夹心" },
  { id: "beads", label: "彩珠" },
  { id: "duck", label: "小鸭" },
];

export const DEFAULT_PHYSICS_SPEC = {
  proportions: { width: 1.18, height: 0.88, depth: 1.08 },
  finish: "matte",
  softness: 0.84,
  compressibility: 0.78,
  recoverySeconds: 4.5,
  damping: 0.88,
};

export function compilePhysicsSpec(spec) {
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
