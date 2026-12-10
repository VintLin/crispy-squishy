import * as THREE from "three";
import { cagePoint, sampleCagePoint } from "./volumeMesh";

function seededRandom(seedStart) {
  let seed = seedStart >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function buildMiniDuckGroup() {
  const duck = new THREE.Group();

  const yellowMat = new THREE.MeshPhysicalMaterial({
    color: "#ffd43b",
    roughness: 0.24,
    metalness: 0,
    clearcoat: 0.75,
    clearcoatRoughness: 0.16,
  });
  const orangeMat = new THREE.MeshPhysicalMaterial({
    color: "#ff7b29",
    roughness: 0.28,
    metalness: 0,
    clearcoat: 0.65,
  });
  const eyeMat = new THREE.MeshPhysicalMaterial({
    color: "#221d2b",
    roughness: 0.12,
    metalness: 0,
    clearcoat: 1,
  });
  const highlightMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });

  // Plump body
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 18), yellowMat);
  body.scale.set(1.02, 0.82, 1.24);
  body.position.set(0, -0.06, -0.02);
  duck.add(body);

  // Round head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 24, 18), yellowMat);
  head.position.set(0, 0.17, 0.1);
  duck.add(head);

  // Perky tail
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 14), yellowMat);
  tail.rotation.x = -Math.PI * 0.34;
  tail.position.set(0, 0.03, -0.28);
  duck.add(tail);

  // Little wings
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), yellowMat);
    wing.scale.set(0.45, 0.72, 1.25);
    wing.position.set(side * 0.22, -0.04, -0.02);
    wing.rotation.z = side * -0.22;
    duck.add(wing);
  }

  // Cute flattened beak
  const beak = new THREE.Mesh(new THREE.SphereGeometry(0.085, 18, 12), orangeMat);
  beak.scale.set(1.15, 0.52, 1.32);
  beak.position.set(0, 0.145, 0.285);
  duck.add(beak);

  // Glossy eyes + tiny highlights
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
  constructor(cage, type = "none") {
    this.cage = cage;
    this.type = type;
    this.group = new THREE.Group();
    this.beadsMesh = undefined;
    this.beadBindings = [];
    this.beadScales = [];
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
    const count = 22;
    const rand = seededRandom(8842);
    const palette = ["#ff8fab", "#ffd166", "#72efdd", "#c8b6ff", "#fff8f0", "#ffadad", "#90e0ef"];
    const minRadius = Math.min(...this.cage.radii);
    const baseBeadRadius = Math.max(0.068, Math.min(0.115, minRadius * 0.14));

    const geo = new THREE.SphereGeometry(baseBeadRadius, 18, 14);
    const mat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });

    this.beadsMesh = new THREE.InstancedMesh(geo, mat, count);
    this.beadsMesh.frustumCulled = false;

    const placed = [];
    const color = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      // Pick interior logical points with minimum separation so beads never overlap
      let q = [0, 0, 0];
      for (let attempt = 0; attempt < 24; attempt += 1) {
        const cand = [
          (rand() * 2 - 1) * 0.62,
          (rand() * 2 - 1) * 0.54,
          (rand() * 2 - 1) * 0.62,
        ];
        if (Math.hypot(cand[0], cand[1], cand[2]) > 0.78) continue;
        const tooClose = placed.some(
          (p) => Math.hypot(p[0] - cand[0], p[1] - cand[1], p[2] - cand[2]) < 0.28
        );
        if (!tooClose) {
          q = cand;
          break;
        }
        q = cand;
      }
      placed.push(q);
      this.beadBindings.push(cagePoint(this.cage, q));
      this.beadScales.push(0.76 + rand() * 0.48);

      color.set(palette[i % palette.length]);
      this.beadsMesh.setColorAt(i, color);
    }

    if (this.beadsMesh.instanceColor) {
      this.beadsMesh.instanceColor.needsUpdate = true;
    }
    this.group.add(this.beadsMesh);
  }

  buildDuck() {
    const built = buildMiniDuckGroup();
    this.duck = built.root;
    this.duckMaterials = built.materials;

    const minRadius = Math.min(...this.cage.radii);
    this.duckScale = Math.max(0.75, Math.min(1.55, minRadius * 1.48));
    this.duck.scale.setScalar(this.duckScale);

    // 4 volumetric cage anchor points to track live translation + local tilt/rotation
    const cy = -0.05;
    this.duckFrame = {
      center: cagePoint(this.cage, [0, cy, 0]),
      right: cagePoint(this.cage, [0.24, cy, 0]),
      up: cagePoint(this.cage, [0, cy + 0.24, 0]),
      front: cagePoint(this.cage, [0, cy, 0.24]),
    };

    this.group.add(this.duck);
  }

  update(positions) {
    if (this.beadsMesh) {
      for (let i = 0; i < this.beadBindings.length; i += 1) {
        const pos = sampleCagePoint(positions, this.beadBindings[i]);
        this.dummy.position.set(pos[0], pos[1], pos[2]);
        this.dummy.rotation.set(0, 0, 0);
        this.dummy.scale.setScalar(this.beadScales[i]);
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

      // Orthonormalize local cage frame for smooth natural tilt without distorting rigid plastic toy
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
