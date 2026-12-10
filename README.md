<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Crispy Squishy: 3D crispy-shell squishy simulator built with Three.js and browser XPBD physics">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/renderer-Three.js-EA580C?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/physics-XPBD_%2B_Voronoi_Shell-2563EB?style=flat-square" alt="XPBD + Voronoi Shell">
  <img src="https://img.shields.io/badge/assets-100%25_Procedural-16A34A?style=flat-square" alt="100% Procedural">
  <img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square" alt="MIT License">
</p>

A browser-native 3D crispy-shell squishy simulator deployed at [`vintlin.com/crispy-squishy/`](https://vintlin.com/crispy-squishy/), combining **Three.js** rendering, a volumetric **XPBD** soft-body solver with plastic dent retention, a **3D extruded Voronoi crispy shell**, and **procedural Web Audio synthesis**.

## Overview

- **4 Procedural 3D Shapes**: Sugar Cube (`冰糖方块`), Berry Drop (`莓果糖滴`), Cheese Wedge (`芝士脆角`), and Taro Puff (`芋泥糯团`).
- **3 Surface Modes**:
  - **Crispy (`脆壳`)**: Glossy 3D extruded Voronoi glaze shell that forms hairline cracks on light press, fractures with visible cross-section thickness and 3D tumbling chips, and sinks plastically with the soft inner dough.
  - **Sparkle (`细闪`)**: Soft-touch elastic body with surface-bound star sparkles.
  - **Glass (`透亮`)**: Translucent refractive jelly with environment reflections on a frosted studio plinth.
- **Zero External Assets**: All geometry, clay bump maps, face graphics, and crunch/knead sound effects are synthesized procedurally in the browser.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4174/crispy-squishy/`.

```bash
npm run build
npm run deploy:pages
```

## License

[MIT License](./LICENSE). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for open-source attributions.
