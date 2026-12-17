import * as THREE from "three";
import { cagePoint, sampleCagePoint } from "./volumeMesh";

function seededRandom(seedStart) {
  let seed = seedStart >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function buildMiniDuckGroup(envMap) {
  const duck = new THREE.Group();

  const yellowMat = new THREE.MeshPhysicalMaterial({
    color: "#ffd43b",
    roughness: 0.16,
    metalness: 0.02,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    envMap: envMap ?? null,
    envMapIntensity: 1.3,
  });
  const orangeMat = new THREE.MeshPhysicalMaterial({
    color: "#ff7b29",
    roughness: 0.2,
    metalness: 0,
    clearcoat: 0.8,
    envMap: envMap ?? null,
    envMapIntensity: 1.2,
  });
  const eyeMat = new THREE.MeshPhysicalMaterial({
    color: "#1e1928",
    roughness: 0.08,
    metalness: 0,
    clearcoat: 1,
    envMap: envMap ?? null,
    envMapIntensity: 1.5,
  });
  const highlightMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 18), yellowMat);
  body.scale.set(1.02, 0.82, 1.24);
  body.position.set(0, -0.06, -0.02);
  duck.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 24, 18), yellowMat);
  head.position.set(0, 0.17, 0.1);
  duck.add(head);

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 14), yellowMat);
  tail.rotation.x = -Math.PI * 0.34;
  tail.position.set(0, 0.03, -0.28);
  duck.add(tail);

  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), yellowMat);
    wing.scale.set(0.45, 0.72, 1.25);
    wing.position.set(side * 0.22, -0.04, -0.02);
    wing.rotation.z = side * -0.22;
    duck.add(wing);
  }

  const beak = new THREE.Mesh(new THREE.SphereGeometry(0.085, 18, 12), orangeMat);
  beak.scale.set(1.15, 0.52, 1.32);
  beak.position.set(0, 0.145, 0.285);
  duck.add(beak);

  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), eyeMat);
    eye.position.set(side * 0.082, 0.215, 0.242);
    duck.add(eye);

    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 8), highlightMat);
    dot.position.set(side * 0.078, 0.224, 0.266);
    duck.add(dot);
  }

  return {
    root: duck,
    materials: [yellowMat, orangeMat, eyeMat, highlightMat],
  };
}

export class InnerCharms {
  constructor(cage, type = "none", envMap = null) {
    this.cage = cage;
    this.type = type;
    this.envMap = envMap;
    this.group = new THREE.Group();
    this.beadsMesh = undefined;
    this.beads = [];
    this.duck = undefined;
    this.duckMaterials = [];
    this.duckFrame = undefined;
    this.dummy = new THREE.Object3D();
    this.basisMat = new THREE.Matrix4();
    this.basisX = new THREE.Vector3();
    this.basisY = new THREE.Vector3();
    this.basisZ = new THREE.Vector3();

    if (type === "beads") {
      this.buildBeads();
    } else if (type === "duck") {
      this.buildDuck();
    }
  }

  buildBeads() {
    const count = 24;
    const rand = seededRandom(8842);
    // Luminous pearl & crystal candy palette that stays clean and vibrant through colored jelly
    const palette = ["#ff7ea5", "#ffd15c", "#5be9dc", "#c4adff", "#fff9f2", "#ff9e80", "#70d6ff"];
    const minRadius = Math.min(...this.cage.radii);
    this.baseBeadRadius = Math.max(0.072, Math.min(0.112, minRadius * 0.145));

    const geo = new THREE.SphereGeometry(this.baseBeadRadius, 24, 18);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: new THREE.Color("#ffffff"),
      emissiveIntensity: 0.08,
      roughness: 0.07,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.92,
      iridescenceIOR: 1.38,
      iridescenceThicknessMinimum: 140,
      iridescenceThicknessMaximum: 420,
      envMap: this.envMap,
      envMapIntensity: 1.75,
    });

    this.beadsMesh = new THREE.InstancedMesh(geo, mat, count);
    this.beadsMesh.frustumCulled = false;

    const placed = [];
    const color = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      let q = [0, 0, 0];
      for (let attempt = 0; attempt < 28; attempt += 1) {
        const cand = [
          (rand() * 2 - 1) * 0.64,
          (rand() * 2 - 1) * 0.56,
          (rand() * 2 - 1) * 0.64,
        ];
        if (Math.hypot(cand[0], cand[1], cand[2]) > 0.78) continue;
        const tooClose = placed.some(
          (p) => Math.hypot(p[0] - cand[0], p[1] - cand[1], p[2] - cand[2]) < 0.27
        );
        if (!tooClose) {
          q = cand;
          break;
        }
        q = cand;
      }
      placed.push(q);
      const scale = 0.78 + rand() * 0.44;
      const worldPos = sampleCagePoint(this.cage.rest, cagePoint(this.cage, q));

      this.beads.push({
        q: [...q],
        homeQ: [...q],
        pos: [...worldPos],
        vel: [0, 0, 0],
        scale,
        radius: this.baseBeadRadius * scale,
      });

      color.set(palette[i % palette.length]);
      this.beadsMesh.setColorAt(i, color);
    }

    if (this.beadsMesh.instanceColor) {
      this.beadsMesh.instanceColor.needsUpdate = true;
    }
    this.group.add(this.beadsMesh);
  }

  buildDuck() {
    const built = buildMiniDuckGroup(this.envMap);
    this.duck = built.root;
    this.duckMaterials = built.materials;

    const minRadius = Math.min(...this.cage.radii);
    this.duckScale = Math.max(0.75, Math.min(1.55, minRadius * 1.48));
    this.duck.scale.setScalar(this.duckScale);

    const cy = -0.05;
    this.duckFrame = {
      center: cagePoint(this.cage, [0, cy, 0]),
      right: cagePoint(this.cage, [0.24, cy, 0]),
      up: cagePoint(this.cage, [0, cy + 0.24, 0]),
      front: cagePoint(this.cage, [0, cy, 0.24]),
    };

    this.group.add(this.duck);
  }

  reset() {
    for (const bead of this.beads) {
      bead.q[0] = bead.homeQ[0];
      bead.q[1] = bead.homeQ[1];
      bead.q[2] = bead.homeQ[2];
      bead.vel[0] = 0;
      bead.vel[1] = 0;
      bead.vel[2] = 0;
    }
  }

  clampLogical(q, radius) {
    const r = this.cage.radii;
    const mx = Math.max(0.25, 0.84 - radius / Math.max(0.25, r[0]));
    const my = Math.max(0.25, 0.82 - radius / Math.max(0.25, r[1]));
    const mz = Math.max(0.25, 0.84 - radius / Math.max(0.25, r[2]));
    q[0] = Math.max(-mx, Math.min(mx, q[0]));
    q[1] = Math.max(-my, Math.min(my, q[1]));
    q[2] = Math.max(-mz, Math.min(mz, q[2]));

    // Keep beads inside rounded & curved silhouettes
    if (this.cage.shape === "croissant" || this.cage.shape === "shrimp") {
      q[0] = Math.max(-0.72, Math.min(0.72, q[0]));
      const rSec = Math.hypot(q[1] / my, q[2] / mz);
      if (rSec > 0.78) {
        q[1] *= 0.78 / rSec;
        q[2] *= 0.78 / rSec;
      }
    } else if (
      this.cage.shape === "taro-puff" ||
      this.cage.shape === "berry-drop" ||
      this.cage.shape === "caramel-pudding" ||
      this.cage.shape === "tomato" ||
      this.cage.shape === "strawberry-mochi" ||
      this.cage.shape === "chestnut" ||
      this.cage.shape === "macaron" ||
      this.cage.shape === "jelly-bear"
    ) {
      const len = Math.hypot(q[0] / mx, q[1] / my, q[2] / mz);
      if (len > 1) {
        q[0] /= len;
        q[1] /= len;
        q[2] /= len;
      }
    }
  }

  update(positions, dt = 1 / 60, contactInfo = null) {
    if (this.beadsMesh && this.beads.length > 0) {
      const stepDt = Math.min(0.033, Math.max(0.001, dt));
      const invR = [
        1 / Math.max(0.3, this.cage.radii[0]),
        1 / Math.max(0.3, this.cage.radii[1]),
        1 / Math.max(0.3, this.cage.radii[2]),
      ];

      // 1. Evaluate current world positions from live deformed volumetric cage
      for (const bead of this.beads) {
        const w = sampleCagePoint(positions, cagePoint(this.cage, bead.q));
        bead.pos[0] = w[0];
        bead.pos[1] = w[1];
        bead.pos[2] = w[2];
      }

      // 2. Finger-to-bead collision: physically push & scatter beads away from the finger!
      if (contactInfo && contactInfo.active && contactInfo.world && contactInfo.intensity > 0.05) {
        const n = contactInfo.normal;
        const depthOffset = 0.14 + 0.34 * contactInfo.intensity;
        const fx = contactInfo.world[0] - n[0] * depthOffset;
        const fy = contactInfo.world[1] - n[1] * depthOffset;
        const fz = contactInfo.world[2] - n[2] * depthOffset;
        const fingerRadius = 0.44 + 0.22 * contactInfo.intensity;
        const tangent = contactInfo.tangent ?? [0, 0, 0];

        for (const bead of this.beads) {
          const dx = bead.pos[0] - fx;
          const dy = bead.pos[1] - fy;
          const dz = bead.pos[2] - fz;
          const dist = Math.hypot(dx, dy, dz);
          const minD = fingerRadius + bead.radius;
          if (dist < minD) {
            const overlap = minD - dist;
            let nx = dist > 1e-4 ? dx / dist : 1;
            let ny = dist > 1e-4 ? dy / dist : 0;
            let nz = dist > 1e-4 ? dz / dist : 0;
            // Bias slightly sideways so beads squirt outward around the fingertip
            nx += tangent[0] * 0.4;
            ny += tangent[1] * 0.25;
            nz += tangent[2] * 0.4;
            const nLen = Math.hypot(nx, ny, nz) || 1;
            nx /= nLen;
            ny /= nLen;
            nz /= nLen;

            const push = overlap * 0.22;
            bead.pos[0] += nx * push;
            bead.pos[1] += ny * push;
            bead.pos[2] += nz * push;

            // Thick dough / dense gel feel: slow creeping displacement instead of water-like shooting
            const kick = Math.min(0.42, overlap * 1.35);
            bead.vel[0] += nx * kick + tangent[0] * 0.22;
            bead.vel[1] += ny * kick + tangent[1] * 0.14;
            bead.vel[2] += nz * kick + tangent[2] * 0.22;
          }
        }
      }

      // 3. Heavy viscous dough/gel damping so beads settle smoothly right where pushed
      const drag = Math.exp(-18 * stepDt);
      for (const bead of this.beads) {
        bead.vel[0] *= drag;
        bead.vel[1] *= drag;
        bead.vel[2] *= drag;
        bead.pos[0] += bead.vel[0] * stepDt;
        bead.pos[1] += bead.vel[1] * stepDt;
        bead.pos[2] += bead.vel[2] * stepDt;
      }

      // 4. Rigid sphere-to-sphere separation with heavy viscous collision (no bouncy billiards)
      const count = this.beads.length;
      for (let iter = 0; iter < 3; iter += 1) {
        for (let i = 0; i < count; i += 1) {
          const a = this.beads[i];
          for (let j = i + 1; j < count; j += 1) {
            const b = this.beads[j];
            const dx = b.pos[0] - a.pos[0];
            const dy = b.pos[1] - a.pos[1];
            const dz = b.pos[2] - a.pos[2];
            const dist = Math.hypot(dx, dy, dz);
            const minDist = a.radius + b.radius + 0.006;
            if (dist < minDist) {
              const overlap = (minDist - dist) * 0.42;
              const nx = dist > 1e-4 ? dx / dist : 1;
              const ny = dist > 1e-4 ? dy / dist : 0;
              const nz = dist > 1e-4 ? dz / dist : 0;

              a.pos[0] -= nx * overlap;
              a.pos[1] -= ny * overlap;
              a.pos[2] -= nz * overlap;
              b.pos[0] += nx * overlap;
              b.pos[1] += ny * overlap;
              b.pos[2] += nz * overlap;

              if (iter === 0) {
                const rvx = b.vel[0] - a.vel[0];
                const rvy = b.vel[1] - a.vel[1];
                const rvz = b.vel[2] - a.vel[2];
                const vn = rvx * nx + rvy * ny + rvz * nz;
                if (vn < 0) {
                  const imp = -0.15 * vn;
                  a.vel[0] -= imp * nx;
                  a.vel[1] -= imp * ny;
                  a.vel[2] -= imp * nz;
                  b.vel[0] += imp * nx;
                  b.vel[1] += imp * ny;
                  b.vel[2] += imp * nz;
                }
              }
            }
          }
        }
      }

      // 5. Map world delta back into logical cage space + enforce soft-body containment
      for (let i = 0; i < count; i += 1) {
        const bead = this.beads[i];
        const prevWorld = sampleCagePoint(positions, cagePoint(this.cage, bead.q));
        bead.q[0] += (bead.pos[0] - prevWorld[0]) * invR[0];
        bead.q[1] += (bead.pos[1] - prevWorld[1]) * invR[1];
        bead.q[2] += (bead.pos[2] - prevWorld[2]) * invR[2];
        this.clampLogical(bead.q, bead.radius);

        // Final render position guaranteed 100% inside the live deformed soft body!
        const finalPos = sampleCagePoint(positions, cagePoint(this.cage, bead.q));
        bead.pos[0] = finalPos[0];
        bead.pos[1] = finalPos[1];
        bead.pos[2] = finalPos[2];

        this.dummy.position.set(finalPos[0], finalPos[1], finalPos[2]);
        this.dummy.rotation.set(0, 0, 0);
        this.dummy.scale.setScalar(bead.scale);
        this.dummy.updateMatrix();
        this.beadsMesh.setMatrixAt(i, this.dummy.matrix);
      }
      this.beadsMesh.instanceMatrix.needsUpdate = true;
    }

    if (this.duck && this.duckFrame) {
      const c = sampleCagePoint(positions, this.duckFrame.center);
      const r = sampleCagePoint(positions, this.duckFrame.right);
      const u = sampleCagePoint(positions, this.duckFrame.up);
      const f = sampleCagePoint(positions, this.duckFrame.front);

      this.duck.position.set(c[0], c[1], c[2]);

      this.basisX.set(r[0] - c[0], r[1] - c[1], r[2] - c[2]).normalize();
      this.basisY.set(u[0] - c[0], u[1] - c[1], u[2] - c[2]).normalize();
      this.basisZ.crossVectors(this.basisX, this.basisY).normalize();
      if (this.basisZ.dot(new THREE.Vector3(f[0] - c[0], f[1] - c[1], f[2] - c[2])) < 0) {
        this.basisZ.negate();
      }
      this.basisY.crossVectors(this.basisZ, this.basisX).normalize();

      this.basisMat.makeBasis(this.basisX, this.basisY, this.basisZ);
      this.duck.quaternion.setFromRotationMatrix(this.basisMat);
    }
  }

  dispose() {
    if (this.beadsMesh) {
      this.beadsMesh.geometry.dispose();
      this.beadsMesh.material.dispose();
    }
    if (this.duck) {
      this.duck.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry.dispose();
        }
      });
      for (const mat of this.duckMaterials) {
        mat.dispose();
      }
    }
  }
}
