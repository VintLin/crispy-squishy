<p align="right">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Crispy Squishy：基于 Three.js 与 XPBD 物理的 3D 脆皮捏捏模拟器">
</p>

<p align="center">
  <a href="https://vintlin.com/crispy-squishy/"><img src="https://img.shields.io/badge/在线体验-vintlin.com-EA580C?style=flat-square" alt="在线体验"></a>
  <img src="https://img.shields.io/badge/renderer-Three.js-2563EB?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/assets-100%25_Procedural-16A34A?style=flat-square" alt="100% 程序化生成">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square" alt="MIT 开源协议"></a>
</p>

在浏览器里直接按压、捏裂、揉捏 3D 脆皮捏捏：轻按浮现细裂纹，深按崩落立体糖衣脆片并留下塑性指痕，同时实时合成清脆的裂壳与揉泥音效。

## 效果预览

在线直接体验：**[`vintlin.com/crispy-squishy/`](https://vintlin.com/crispy-squishy/)**，无需安装，零外部媒体素材依赖。

| 交互动作 | 视觉与触感反馈 |
| :--- | :--- |
| **轻按 / 按住** | 高光糖衣表面浮现细密裂纹，软糯内芯随压力柔和下陷。 |
| **深按 / 拖动** | 脆壳沿立体断口崩裂并掉落 3D 翻滚脆片，内芯保留塑性压痕并缓慢回弹。 |
| **切换材质与夹心** | 随时切换 **脆壳 / 细闪 / 透亮** 三种表面，以及 **无夹心 / 彩珠 / 小鸭** 内部装饰。 |
| **键盘与工具栏** | 按住 `Space` / `Enter` 捏压、`Esc` 一键复原，工具栏支持旋转视角、切换明暗主题、开关音效与全屏。 |

## 核心功能

- **14 款程序化 3D 造型**：冰糖方块（Sugar Cube）、莓果糖滴（Berry Drop）、芝士脆角（Cheese Wedge）、芋泥糯团（Taro Puff）、焦糖布蕾（Caramel Pudding）、奶油猫爪（Kitty Paw）、软糖番茄（Tomato）、蜜桃虾仁（Shrimp）、荷包蛋（Fried Egg）、草莓大福（Strawberry Mochi）、黄油可颂（Butter Croissant）、云朵马卡龙（Cloud Macaron）、糖炒栗子（Roasted Chestnut）与果冻小熊（Jelly Bear）。
- **3 种材质形态**：
  - **脆壳（Crispy）**：有厚度的 3D Voronoi 糖衣外壳，支持细裂纹、崩裂断口、落桌脆片与塑性下陷。
  - **细闪（Sparkle）**：柔光慢回弹软体，表面星形闪粉随形变贴合移动。
  - **透亮（Glass）**：物理折射透明果冻质感，搭配柔光磨砂圆台与环境反射。
- **3 种内部夹心**：支持切换 **无夹心**、**彩珠** 与 **小鸭** 内部悬浮饰件。
- **实时程序化音效**：通过 Web Audio API 按按压力度实时合成脆壳裂响、微裂嘎吱声与柔和揉泥声。
- **零外部素材依赖**：全部几何模型、黏土凹凸纹理、表情贴图与音效均由代码在浏览器端实时生成。

## 快速开始

```bash
npm install
npm run dev
```

在浏览器打开 `http://127.0.0.1:4174/crispy-squishy/`。

构建与部署到 GitHub Pages：

```bash
npm run build
npm run deploy:pages
```

## 架构与文档

- **软体物理**：采用低分辨率四面体 XPBD 体积笼（`src/volumeMesh.js`、`src/xpbdSolver.js`）驱动高分辨率表面网格，支持可调柔软度、可压缩性与塑性留痕回弹。
- **外壳、夹心与音效**：立体 Voronoi 脆壳（`src/crispyShell.js`）、内部夹心（`src/innerCharms.js`）、表面特效（`src/surfaceFX.js`）与程序化音效（`src/soundEngine.js`）由 `src/squishyStage.js` 与 `src/main.jsx` 统一调度。
- 更多产品边界与第三方开源算法归属见 [CONTEXT.md](./CONTEXT.md) 与 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

## Star History

<a href="https://www.star-history.com/#VintLin/crispy-squishy&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date" />
 </picture>
</a>

## 开源协议

基于 [MIT License](./LICENSE) 开源；第三方开源算法归属说明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
