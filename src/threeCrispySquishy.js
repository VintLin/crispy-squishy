import * as THREE from "three";
import { createSurface, embedSurface, generateCage, surfaceDepth } from "./squishyLabCage";
import { FIXED_DT, SquishyBody } from "./squishyLabSolver";

const MAX_CATCH_UP_STEPS = 8;
const FLOOR_Y = 0;
const scratch = {
  barycentric: new THREE.Vector3(),
  normal: new THREE.Vector3(),
  vertexA: new THREE.Vector3(),
  vertexB: new THREE.Vector3(),
  vertexC: new THREE.Vector3(),
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function physicsShape(id) {
  if (id === "strawberry") return "strawberry";
  if (id === "bear") return "bear";
  if (id === "cream-bun") return "cream";
  return "rice";
}

function pressureAt(elapsed) {
  const t = clamp(elapsed / 0.85, 0, 1);
  return (1 - (1 - t) ** 2) * 0.88;
}

function sustainAt(elapsed) {
  const t = clamp((elapsed - 1) / 5, 0, 1);
  return t * t * (3 - 2 * t);
}

function createDoughMaterial(color) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.76,
    metalness: 0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.7,
  });
}

export class CrispyThreeSimulation {
  constructor(canvas, shape) {
    this.canvas = canvas;
    this.shape = shape;
    this.shapeId = physicsShape(shape.id);
    this.cage = generateCage(this.shapeId);
    this.surface = createSurface(this.cage, 30);
    this.body = new SquishyBody(this.shapeId);
    this.pointer = {
      active: false,
      position: new THREE.Vector3(),
      normal: new THREE.Vector3(0, 1, 0),
      pressure: 0,
      moved: 0,
    };
    this.lastContact = null;
    this.accumulator = 0;
    this.holdTime = 0;
    this.indentation = 0;
    this.contactCount = 0;
    this.raycaster = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    this.camera.position.set(0, 5.6, 3.9);
    this.camera.lookAt(0, 0.72, 0);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setClearColor(0x000000, 0);

    this.world = new THREE.Group();
    this.scene.add(this.world);
    this.addLights();
    this.createMeshes();
    this.reset();
  }

  addLights() {
    this.scene.add(new THREE.HemisphereLight(0xfff8ed, 0x64708d, 1.1));
    const key = new THREE.DirectionalLight(0xfff4df, 3.4);
    key.position.set(-3.6, 6.5, 2.8);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xdce8ff, 0.8);
    fill.position.set(3, 3.2, 4);
    this.scene.add(fill);
  }

  createMeshes() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(this.surface.rest.slice(), 3));
    geometry.setIndex(new THREE.BufferAttribute(this.surface.indices, 1));
    geometry.computeVertexNormals();
    this.referenceNormals = geometry.getAttribute("normal").array.slice();
    this.doughMaterial = createDoughMaterial(this.shape.color);
    this.doughMesh = new THREE.Mesh(geometry, this.doughMaterial);
    this.doughMesh.castShadow = true;
    this.doughMesh.receiveShadow = true;
    this.world.add(this.doughMesh);

    this.tableMaterial = new THREE.MeshStandardMaterial({ color: 0xf5f1eb, roughness: 1, metalness: 0 });
    this.table = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), this.tableMaterial);
    this.table.rotation.x = -Math.PI / 2;
    this.table.position.y = FLOOR_Y;
    this.table.receiveShadow = true;
    this.world.add(this.table);

    this.shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1, 64),
      new THREE.MeshBasicMaterial({ color: 0x3c3037, transparent: true, opacity: 0.18, depthWrite: false })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.set(0, FLOOR_Y + 0.008, 0);
    this.shadow.scale.set(1.55, 0.7, 1);
    this.world.add(this.shadow);
  }

  setTheme(isDark) {
    this.tableMaterial.color.set(isDark ? 0x000000 : 0xf5f1eb);
    this.shadow.material.opacity = isDark ? 0.45 : 0.18;
  }

  setShape(shape) {
    this.shape = shape;
    this.doughMaterial.color.set(shape.color);
  }

  reset() {
    this.body.reset();
    this.pointer.active = false;
    this.pointer.pressure = 0;
    this.pointer.moved = 0;
    this.lastContact = null;
    this.accumulator = 0;
    this.holdTime = 0;
    this.indentation = 0;
    this.contactCount = 0;
    this.refreshSurface();
  }

  resize(width, height) {
    this.camera.aspect = width / Math.max(height, 1);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  projectPointer(clientX, clientY) {
    const bounds = this.canvas.getBoundingClientRect();
    this.ndc.x = ((clientX - bounds.left) / Math.max(bounds.width, 1)) * 2 - 1;
    this.ndc.y = -((clientY - bounds.top) / Math.max(bounds.height, 1)) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hit = this.raycaster.intersectObject(this.doughMesh, false)[0];
    if (!hit?.face) return null;

    const { a, b, c } = hit.face;
    const position = this.doughMesh.geometry.getAttribute("position");
    scratch.vertexA.fromBufferAttribute(position, a);
    scratch.vertexB.fromBufferAttribute(position, b);
    scratch.vertexC.fromBufferAttribute(position, c);
    THREE.Triangle.getBarycoord(hit.point, scratch.vertexA, scratch.vertexB, scratch.vertexC, scratch.barycentric);

    const point = [0, 0, 0];
    for (let axis = 0; axis < 3; axis += 1) {
      point[axis] = this.surface.rest[a * 3 + axis] * scratch.barycentric.x
        + this.surface.rest[b * 3 + axis] * scratch.barycentric.y
        + this.surface.rest[c * 3 + axis] * scratch.barycentric.z;
    }

    const normal = new THREE.Vector3(
      this.referenceNormals[a * 3] * scratch.barycentric.x + this.referenceNormals[b * 3] * scratch.barycentric.y + this.referenceNormals[c * 3] * scratch.barycentric.z,
      this.referenceNormals[a * 3 + 1] * scratch.barycentric.x + this.referenceNormals[b * 3 + 1] * scratch.barycentric.y + this.referenceNormals[c * 3 + 1] * scratch.barycentric.z,
      this.referenceNormals[a * 3 + 2] * scratch.barycentric.x + this.referenceNormals[b * 3 + 2] * scratch.barycentric.y + this.referenceNormals[c * 3 + 2] * scratch.barycentric.z
    ).normalize();

    return {
      point,
      normal: normal.toArray(),
      world: hit.point.clone(),
      surfacePoint: { nodes: [a, b, c], weights: [scratch.barycentric.x, scratch.barycentric.y, scratch.barycentric.z] },
    };
  }

  pointerDown(clientX, clientY) {
    const hit = this.projectPointer(clientX, clientY);
    if (!hit) return false;
    this.pointer.active = true;
    this.pointer.position.copy(hit.world);
    this.pointer.normal.fromArray(hit.normal);
    this.pointer.pressure = 0;
    this.pointer.moved = 0;
    this.holdTime = 0;
    this.lastContact = hit;
    return true;
  }

  pointerMove(clientX, clientY) {
    if (!this.pointer.active) return;
    const hit = this.projectPointer(clientX, clientY);
    if (!hit) return;
    this.pointer.moved += hit.world.distanceTo(this.pointer.position);
    this.pointer.position.copy(hit.world);
    this.pointer.normal.lerp(new THREE.Vector3().fromArray(hit.normal), 0.25).normalize();
    this.lastContact = hit;
  }

  pointerUp() {
    if (!this.pointer.active) return;
    this.pointer.active = false;
    this.body.setContact(null);
  }

  update(deltaSeconds) {
    const delta = clamp(Number.isFinite(deltaSeconds) ? deltaSeconds : FIXED_DT, 0, 0.1);
    this.accumulator += delta;
    let steps = 0;
    while (this.accumulator >= FIXED_DT && steps < MAX_CATCH_UP_STEPS) {
      this.step();
      this.accumulator -= FIXED_DT;
      steps += 1;
    }
    if (steps === MAX_CATCH_UP_STEPS) this.accumulator = 0;
    this.refreshSurface();
    this.renderer.render(this.scene, this.camera);
  }

  step() {
    if (this.pointer.active) {
      this.holdTime += FIXED_DT;
      this.pointer.pressure = pressureAt(this.holdTime);
      this.body.setContact({
        point: this.lastContact.point,
        normal: this.pointer.normal.toArray(),
        intensity: this.pointer.pressure,
        sustain: sustainAt(this.holdTime),
      });
    } else {
      this.pointer.pressure = 0;
      this.body.setContact(null);
    }
    this.body.step();
  }

  refreshSurface() {
    const position = this.doughMesh.geometry.getAttribute("position");
    embedSurface(this.cage, this.body.positions, this.surface, position.array);
    position.needsUpdate = true;
    this.doughMesh.geometry.computeVertexNormals();
    this.updateDataset();
  }

  updateDataset() {
    if (this.lastContact) {
      const position = this.doughMesh.geometry.getAttribute("position").array;
      this.indentation = clamp(surfaceDepth(this.surface, position, this.lastContact.surfacePoint, this.pointer.normal.toArray()), 0, 0.7);
    } else {
      this.indentation *= 0.999;
    }
    this.contactCount = this.body.influence.filter((value) => value > 0.012).length;
    this.canvas.dataset.engine = "squishy-lab XPBD volume cage";
    this.canvas.dataset.phase = this.pointer.active ? "pressing" : this.indentation > 0.02 ? "deformed" : "idle";
    this.canvas.dataset.holdTime = this.holdTime.toFixed(3);
    this.canvas.dataset.pressure = this.pointer.pressure.toFixed(3);
    this.canvas.dataset.indentation = this.indentation.toFixed(3);
    this.canvas.dataset.contactCount = String(this.contactCount);
  }

  dispose() {
    this.doughMesh.geometry.dispose();
    this.doughMaterial.dispose();
    this.table.geometry.dispose();
    this.tableMaterial.dispose();
    this.shadow.geometry.dispose();
    this.shadow.material.dispose();
    this.renderer.dispose();
  }
}
