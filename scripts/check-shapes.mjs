import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "crispy-squishy-check-"));

try {
  const bundlePath = path.join(tmpDir, "bundle.mjs");
  execFileSync(
    "npx",
    [
      "esbuild",
      path.join(root, "src/volumeMesh.js"),
      "--bundle",
      "--platform=node",
      "--format=esm",
      `--outfile=${bundlePath}`,
    ],
    { stdio: "pipe" }
  );

  const catalogBundlePath = path.join(tmpDir, "catalog.mjs");
  execFileSync(
    "npx",
    [
      "esbuild",
      path.join(root, "src/catalog.js"),
      "--bundle",
      "--platform=node",
      "--format=esm",
      `--outfile=${catalogBundlePath}`,
    ],
    { stdio: "pipe" }
  );

  const { generateVolumeCage, createEmbeddedSurface } = await import(pathToFileURL(bundlePath).href);
  const { SQUISHY_CATALOG, DEFAULT_PHYSICS_SPEC } = await import(pathToFileURL(catalogBundlePath).href);

  const glyphSource = fs.readFileSync(path.join(root, "src/components/ShapeGlyph.jsx"), "utf8");
  const failures = [];

  for (const item of SQUISHY_CATALOG) {
    if (
      item.shape !== "taro-puff" &&
      !glyphSource.includes(`"${item.shape}"`) &&
      !glyphSource.includes(`'${item.shape}'`)
    ) {
      failures.push(`${item.shape}: missing entry in src/components/ShapeGlyph.jsx`);
    }

    try {
      const cage = generateVolumeCage(DEFAULT_PHYSICS_SPEC, 5, item.shape);
      const surface = createEmbeddedSurface(cage, 24);
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 1; i < surface.rest.length; i += 3) {
        if (surface.rest[i] < minY) minY = surface.rest[i];
        if (surface.rest[i] > maxY) maxY = surface.rest[i];
      }
      if (!Number.isFinite(minY) || minY < 0.01) {
        failures.push(`${item.shape}: surface drops below table plane (minY=${minY.toFixed(4)})`);
      }
      console.log(`✓ ${item.shape} (${item.name}): topology ok, y=[${minY.toFixed(2)}, ${maxY.toFixed(2)}]`);
    } catch (error) {
      failures.push(`${item.shape}: ${error.message}`);
    }
  }

  if (failures.length > 0) {
    console.error("\nShape check failed:");
    for (const msg of failures) console.error(`  ✗ ${msg}`);
    process.exit(1);
  }

  console.log(`\nAll ${SQUISHY_CATALOG.length} shapes passed geometry & catalog checks.`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
