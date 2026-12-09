<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="Crispy Squishy: 3D crispy-shell squishy simulator built with Three.js and browser PBD physics">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/renderer-Three.js-EA580C?style=flat-square" alt="Three.js">
  <img src="https://img.shields.io/badge/physics-Custom_PBD-2563EB?style=flat-square" alt="Custom PBD Physics">
  <img src="https://img.shields.io/badge/base_path-%2Fcrispy--squishy%2F-0F172A?style=flat-square" alt="Base Path">
</p>

A browser-native 3D crispy-shell squishy simulator deployed at `/crispy-squishy/`, combining **Three.js** shell rendering with a custom low-resolution **PBD (Position Based Dynamics)** physics solver.

## Overview

| Stage | State | Physical Behavior |
| :---: | :--- | :--- |
| **1** | `intact` | Solid 3D crispy shell ready for pointer interaction |
| **2** | `rupturing` | Surface cracking and irreversible deformation under pressure |
| **3** | `crumbled` | Outer shell fractures, exposing the soft interior |
| **4** | `kneading` | Continuous drag kneading with live PBD particle constraints |
| **5** | `merged` | Shell fragments and soft core blend into a single dough |

## Quick Start

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4174/crispy-squishy/`.

```bash
npm run build
npm run preview
```

## Architecture & Boundaries

- Shell fracture and dough merging live strictly inside the current browser session with no user accounts or server-side persistence.
- See [`CONTEXT.md`](./CONTEXT.md) for implementation details and verification notes.

## Star History

<a href="https://www.star-history.com/#VintLin/crispy-squishy&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=VintLin/crispy-squishy&type=Date" />
 </picture>
</a>

## License

Private repository — all rights reserved unless a license file is added upon public release.
