import * as THREE from "three";
import { facePoint } from "./squishyLabCage";

let libraryPromise;

export function loadDetails() {
  if (!libraryPromise) {
    libraryPromise = fetch(`${import.meta.env.BASE_URL}assets/collection-details.json`).then((res) => {
      if (!res.ok) throw new Error("Details unavailable");
      return res.json();
    });
  }
  return libraryPromise;
}

function bindDetails(surface, asset) {
  const result = [];
  for (let i = 0; i < asset.positions.length; i += 3) {
    result.push({
      ...facePoint(surface, asset.axis, asset.sign, asset.positions[i], asset.positions[i + 1]),
      height: asset.positions[i + 2],
    });
  }
  return result;
}

function updateDetails(bindings, positions, normals, out) {
  for (let i = 0; i < bindings.length; i += 1) {
    const { nodes, weights, height } = bindings[i];
    let nx = 0;
    let ny = 0;
    let nz = 0;
    for (let k = 0; k < 3; k += 1) {
      const n = nodes[k] * 3;
      const w = weights[k];
      nx += normals[n] * w;
      ny += normals[n + 1] * w;
      nz += normals[n + 2] * w;
    }
    const length = Math.hypot(nx, ny, nz) || 1;
    const nVec = [nx / length, ny / length, nz / length];
    for (let a = 0; a < 3; a += 1) {
      let p = 0;
      for (let k = 0; k < 3; k += 1) {
        p += positions[nodes[k] * 3 + a] * weights[k];
      }
      out[i * 3 + a] = p + nVec[a] * height;
    }
  }
}

export class Decorations {
  constructor(surface, appearance, assets) {
    this.group = new THREE.Group();
    this.meshes = [];
    this.sparkle = undefined;
    this.sparkleBindings = [];

    const names = [];
    if (appearance.face) {
      names.push("face");
    }
    if (appearance.shape === "cheese") {
      names.push("cheese");
    }

    const batches = new Map();
    for (const name of names) {
      for (const asset of assets.groups[name] ?? []) {
        let batch = batches.get(asset.color);
        if (!batch) {
          batch = { positions: [], indices: [], bindings: [] };
          batches.set(asset.color, batch);
        }
        const offset = batch.bindings.length;
        batch.bindings.push(...bindDetails(surface, asset));
        batch.positions.push(...asset.positions);
        batch.indices.push(...asset.indices.map((idx) => idx + offset));
      }
    }

    for (const [color, batch] of batches) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(batch.positions.length), 3));
      geometry.setIndex(batch.indices);
      const mesh = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({ color, roughness: 0.62, side: THREE.DoubleSide })
      );
      mesh.frustumCulled = false;
      this.meshes.push({ mesh, bindings: batch.bindings });
      this.group.add(mesh);
    }

    if (appearance.effect === "glitter" || appearance.effect === "clear") {
      const count = 360;
      const colors = new Float32Array(count * 3);
      let seed = 19;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const palette = ["#fffef3", "#f7d782", "#e6aaff", "#bbf4ff"];
      for (let i = 0; i < count; i += 1) {
        const axis = i % 3;
        const sign = i % 7 === 0 ? -1 : 1;
        this.sparkleBindings.push({
          ...facePoint(surface, axis, sign, random() * 1.88 - 0.94, random() * 1.88 - 0.94),
          height: 0.008,
        });
        new THREE.Color(palette[i % palette.length]).toArray(colors, i * 3);
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(16, 1);
      ctx.lineTo(22, 12);
      ctx.lineTo(31, 16);
      ctx.lineTo(22, 20);
      ctx.lineTo(16, 31);
      ctx.lineTo(11, 21);
      ctx.lineTo(1, 16);
      ctx.lineTo(11, 11);
      ctx.closePath();
      ctx.fill();

      const map = new THREE.CanvasTexture(canvas);
      this.sparkle = new THREE.Points(
        geometry,
        new THREE.PointsMaterial({
          size: 0.045,
          map,
          alphaTest: 0.12,
          transparent: true,
          vertexColors: true,
          sizeAttenuation: true,
          depthWrite: false,
        })
      );
      this.sparkle.frustumCulled = false;
      this.group.add(this.sparkle);
    }
  }

  update(positions, normals) {
    for (const { mesh, bindings } of this.meshes) {
      const attr = mesh.geometry.getAttribute("position");
      updateDetails(bindings, positions, normals, attr.array);
      attr.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
    }
    if (this.sparkle) {
      const attr = this.sparkle.geometry.getAttribute("position");
      updateDetails(this.sparkleBindings, positions, normals, attr.array);
      attr.needsUpdate = true;
    }
  }

  dispose() {
    for (const { mesh } of this.meshes) {
      mesh.geometry.dispose();
      mesh.material.map?.dispose();
      mesh.material.dispose();
    }
    if (this.sparkle) {
      this.sparkle.geometry.dispose();
      this.sparkle.material.map?.dispose();
      this.sparkle.material.dispose();
    }
  }
}
