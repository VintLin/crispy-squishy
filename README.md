<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Crispy Squishy: 3D crispy-shell squishy simulator built with Three.js and browser XPBD physics">
</p>

<p align="center">
  <a href="https://vintlin.com/crispy-squishy/"><img src="https://img.shields.io/badge/demo-vintlin.com-EA580C?style=flat-square" alt="Live Demo"></a>
  <img src="https://img.shields.io/badge/renderer-Three.js-2563EB?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/assets-100%25_Procedural-16A34A?style=flat-square" alt="100% Procedural">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square" alt="MIT License"></a>
</p>

Press, crack, and knead 3D crispy-shell squishies right in your browser—complete with hairline fractures, tumbling glaze chips, soft inner dough that holds your thumbprint, and synthesized crunch audio.

## Showcase

Try the interactive 3D simulator live at **[`vintlin.com/crispy-squishy/`](https://vintlin.com/crispy-squishy/)**—no download or external media required.

| Action | What You Feel & See |
| :--- | :--- |
| **Light press / hold** | Hairline cracks appear across the glossy glaze while the inner dough yields softly. |
| **Deep press / drag** | The crispy shell fractures with visible cross-section thickness, shedding 3D tumbling chips while the dough retains a plastic dent. |
| **Switch finish & charm** | Swap between **Crispy**, **Sparkle**, and **Glass** surfaces, or embed **Beads** or a **Duck** charm inside. |
| **Keyboard & studio bar** | Hold `Space` / `Enter` to press, `Esc` to reset, or use the toolbar to rotate, toggle light/dark lighting, mute audio, or enter fullscreen. |

## Features

- **14 Procedural 3D Shapes**: Sugar Cube (`冰糖方块`), Berry Drop (`莓果糖滴`), Cheese Wedge (`芝士脆角`), Taro Puff (`芋泥糯团`), Caramel Pudding (`焦糖布蕾`), Kitty Paw (`奶油猫爪`), Tomato (`软糖番茄`), Shrimp (`蜜桃虾仁`), Fried Egg (`荷包蛋`), Strawberry Mochi (`草莓大福`), Butter Croissant (`黄油可颂`), Cloud Macaron (`云朵马卡龙`), Roasted Chestnut (`糖炒栗子`), and Jelly Bear (`果冻小熊`).
- **3 Tactile Surface Modes**:
  - **Crispy (`脆壳`)**: Glossy 3D extruded Voronoi glaze that cracks, sheds tumbling chips, and sinks plastically with the soft inner dough.
  - **Sparkle (`细闪`)**: Slow-rebound matte body with surface-bound star sparkles that ride the deformation.
  - **Glass (`透亮`)**: Translucent refractive jelly with environment reflections on a frosted studio plinth.
- **3 Inner Inclusions**: Toggle **None**, **Beads (`彩珠`)**, or **Duck (`小鸭`)** charms suspended inside the squishy.
- **Real-Time Procedural Audio**: Web Audio synthesis generates shell cracks, micro-creaks, and soft kneading feedback matched to your press pressure.
- **100% Procedural & Zero External Assets**: Every 3D mesh, clay bump texture, face graphic, and sound effect is generated on the fly in the browser.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4174/crispy-squishy/` in your browser.

Build or deploy to GitHub Pages:

```bash
npm run build
npm run deploy:pages
```

## Architecture & Docs

- **Soft-Body Physics**: A tetrahedral XPBD volumetric cage (`src/volumeMesh.js`, `src/xpbdSolver.js`) drives the embedded high-resolution surface mesh with configurable softness, compressibility, and slow plastic recovery.
- **Shell, Charms & Audio**: Extruded Voronoi fracture tiles (`src/crispyShell.js`), inner inclusions (`src/innerCharms.js`), surface sparkle/material effects (`src/surfaceFX.js`), and Web Audio synthesis (`src/soundEngine.js`) are wired together in `src/squishyStage.js` and `src/main.jsx`.
- See [CONTEXT.md](./CONTEXT.md) for product boundaries and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for open-source attributions.

## Star History

<a href="https://www.star-history.com/#VintLin/crispy-squishy&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date" />
 </picture>
</a>

## License

[MIT License](./LICENSE). See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for open-source attributions.
