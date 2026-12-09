<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Crispy Squishy：基于 Three.js 与浏览器 PBD 物理的三维脆皮捏捏模拟器">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/renderer-Three.js-EA580C?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/physics-Custom_PBD-2563EB?style=flat-square" alt="Custom PBD Physics">
  <img src="https://img.shields.io/badge/base_path-%2Fcrispy--squishy%2F-0F172A?style=flat-square" alt="Base Path">
</p>

一个以 `/crispy-squishy/` 为部署路径的浏览器端三维脆皮捏捏交互模拟器：使用 **Three.js** 渲染三维脆壳，并在浏览器内运行自定义低分辨率 **PBD（Position Based Dynamics）** 物理引擎。

## 交互状态机

| 阶段 | 状态 | 物理表现 |
| :---: | :--- | :--- |
| **1** | `intact` | 完整三维脆壳，等待按压交互 |
| **2** | `rupturing` | 受力产生裂纹与不可逆形变 |
| **3** | `crumbled` | 外壳彻底碎裂，露出内部软体 |
| **4** | `kneading` | 持续拖拽揉捏，实时计算 PBD 粒子约束 |
| **5** | `merged` | 碎片与软体揉合为完整面团 |

## 本地运行与构建

```bash
npm install
npm run dev
```

打开 `http://127.0.0.1:4174/crispy-squishy/`。

```bash
npm run build
npm run preview
```

## 边界说明

- 壳体断裂与面团融合状态仅存在于当前浏览器页面会话内，无账号系统与服务端持久化存储。
- 详细架构与验收记录见 [`CONTEXT.md`](./CONTEXT.md)。
