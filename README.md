# Crispy Squishy

一个以 `/crispy-squishy/` 为部署路径的脆皮捏捏模拟器。

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://127.0.0.1:4174/crispy-squishy/`。

生产构建使用：

```bash
npm run build
npm run preview
```

当前版本使用 Three.js 渲染三维壳体，并在浏览器内运行自定义低分辨率 PBD 物理。互动状态为 `intact → rupturing → crumbled → kneading → merged`。壳体断裂和面团融合只存在于当前页面内，尚未接入账号或服务端存储。
