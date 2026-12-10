<p align="right">
  <a href="./README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Crispy Squishy：基于 Three.js 与 XPBD 物理的 3D 脆皮捏捏模拟器">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/renderer-Three.js-EA580C?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/physics-XPBD_%2B_Voronoi_Shell-2563EB?style=flat-square" alt="XPBD + Voronoi Shell">
  <img src="https://img.shields.io/badge/assets-100%25_Procedural-16A34A?style=flat-square" alt="100% Procedural">
  <img src="https://img.shields.io/badge/license-MIT-0F172A?style=flat-square" alt="MIT License">
</p>

一个运行在浏览器中的 3D 脆皮捏捏模拟器，在线访问：[`vintlin.com/crispy-squishy/`](https://vintlin.com/crispy-squishy/)。结合 **Three.js** 渲染、支持塑性留痕的 **XPBD 体积笼物理**、**有厚度的 3D Voronoi 脆皮外壳** 以及 **Web Audio 程序化音效合成**。

## 特性概览

- **4 款程序化 3D 造型**：冰糖方块、莓果糖滴、芝士脆角、芋泥糯团。
- **3 种材质形态**：
  - **脆壳（Crispy）**：高光立体 Voronoi 糖衣外壳，轻按浮现细裂纹，继续按压崩裂露出厚断口与 3D 落桌脆片，并随塑性内芯一起下陷留痕。
  - **细闪（Sparkle）**：柔光慢回弹软体，表面附着随形变移动的星形闪粉。
  - **透亮（Glass）**：物理折射透明果冻质感，搭配极简柔光玻璃圆台。
- **零外部素材依赖**：全部几何模型、黏土凹凸纹理、表情贴图与脆裂/揉泥音效均由代码实时生成。

## 快速开始

```bash
npm install
npm run dev
```

打开 `http://127.0.0.1:4174/crispy-squishy/`。

```bash
npm run build
npm run deploy:pages
```

## 开源协议

基于 [MIT License](./LICENSE) 开源；第三方开源算法归属说明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
