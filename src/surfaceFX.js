import * as THREE from "three";
import { facePoint } from "./volumeMesh";

function updateBindings(bindings, positions, normals, out) {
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

function createMinimalFaceTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 512, 256);

  // Soft rosy cheeks
  ctx.fillStyle = "rgba(244, 152, 178, 0.72)";
  ctx.beginPath();
  ctx.ellipse(142, 160, 28, 13, 0, 0, Math.PI * 2);
  ctx.ellipse(370, 160, 28, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Minimalist round eyes with tiny specular highlight
  ctx.fillStyle = "#33293d";
  ctx.beginPath();
  ctx.arc(182, 128, 18, 0, Math.PI * 2);
  ctx.arc(330, 128, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(176, 122, 5.5, 0, Math.PI * 2);
  ctx.arc(324, 122, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Gentle curve smile
  ctx.strokeStyle = "#33293d";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(234, 150);
  ctx.quadraticCurveTo(256, 174, 278, 150);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export class SurfaceFX {
  constructor(surface, { hasFace, mode }) {
    this.group = new THREE.Group();
    this.faceMesh = undefined;
    this.faceBindings = [];
    this.sparkle = undefined;
    this.sparkleBindings = [];

    if (hasFace && mode !== "crispy") {
      const cols = 16;
      const rows = 8;
      const uv = [];
      const indices = [];
      for (let y = 0; y <= rows; y += 1) {
        for (let x = 0; x <= cols; x += 1) {
          const u = (x / cols - 0.5) * 0.92;
          const v = (y / rows - 0.5) * 0.48 - 0.04;
          this.faceBindings.push({ ...facePoint(surface, 2, 1, u, v), height: 0.014 });
          uv.push(x / cols, y / rows);
          if (x < cols && y < rows) {
            const a = x + y * (cols + 1);
            indices.push(a, a + 1, a + cols + 1, a + 1, a + cols + 2, a + cols + 1);
          }
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.faceBindings.length * 3), 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(indices);
      const map = createMinimalFaceTexture();
      const mat = new THREE.MeshBasicMaterial({
        map,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
      });
      this.faceMesh = new THREE.Mesh(geo, mat);
      this.faceMesh.frustumCulled = false;
      this.group.add(this.faceMesh);
    }

    if (mode === "sparkle" || mode === "glass") {
      const count = 340;
      const colors = new Float32Array(count * 3);
      let seed = 29;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const palette = ["#fffef6", "#fae090", "#e9c4ff", "#c4f5ff"];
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
      ctx.moveTo(16, 2);
      ctx.lineTo(20, 12);
      ctx.lineTo(30, 16);
      ctx.lineTo(20, 20);
      ctx.lineTo(16, 30);
      ctx.lineTo(12, 20);
      ctx.lineTo(2, 16);
      ctx.lineTo(12, 12);
      ctx.closePath();
      ctx.fill();

      const map = new THREE.CanvasTexture(canvas);
      this.sparkle = new THREE.Points(
        geometry,
        new THREE.PointsMaterial({
          size: 0.044,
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
    if (this.faceMesh) {
      const attr = this.faceMesh.geometry.getAttribute("position");
      updateBindings(this.faceBindings, positions, normals, attr.array);
      attr.needsUpdate = true;
    }
    if (this.sparkle) {
      const attr = this.sparkle.geometry.getAttribute("position");
      updateBindings(this.sparkleBindings, positions, normals, attr.array);
      attr.needsUpdate = true;
    }
  }

  dispose() {
    if (this.faceMesh) {
      this.faceMesh.geometry.dispose();
      this.faceMesh.material.map?.dispose();
      this.faceMesh.material.dispose();
    }
    if (this.sparkle) {
      this.sparkle.geometry.dispose();
      this.sparkle.material.map?.dispose();
      this.sparkle.material.dispose();
    }
  }
}
