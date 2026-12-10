import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { DEFAULT_PHYSICS_SPEC, compilePhysicsSpec } from "./catalog";
import { CrispyShell } from "./crispyShell";
import { InnerCharms } from "./innerCharms";
import { SurfaceFX } from "./surfaceFX";
import { createEmbeddedSurface, embedSurface, surfacePoint } from "./volumeMesh";
import {
  FIXED_DT,
  FixedClock,
  STANDARD_PRESS,
  SoftBody,
  pressureAt,
  standardContact,
  sustainedPressureAt,
} from "./xpbdSolver";

function createMinimalGlassPlinthTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Restrained studio-white frosted circle with subtle concentric reference rings
  const grad = ctx.createRadialGradient(512, 512, 40, 512, 512, 500);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.72, "#f4f6fa");
  grad.addColorStop(1, "#e8edf5");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = "rgba(120, 134, 160, 0.16)";
  ctx.lineWidth = 2;
  for (const r of [160, 290, 410, 492]) {
    ctx.beginPath();
    ctx.arc(512, 512, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(120, 134, 160, 0.1)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(512, 24);
  ctx.lineTo(512, 1000);
  ctx.moveTo(24, 512);
  ctx.lineTo(1000, 512);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export class SquishyStage {
  constructor(canvas, item, mode = "crispy", inclusion = "beads", onState = () => {}) {
    this.canvas = canvas;
    this.onState = onState;
    this.soundFeedback = undefined;
    this.onCrack = undefined;
    this.onMicroCreak = undefined;
    this.onMergedChange = undefined;
    this.disposed = false;
    this.environment = undefined;
    this.clayBumpTexture = undefined;
    this.surfaceFX = undefined;
    this.crispyShell = undefined;
    this.innerCharms = undefined;
    this.clock = new FixedClock();
    this.raycaster = new THREE.Raycaster();
    this.angle = 0.38;
    this.isDark = false;
    this.item = item;
    this.mode = mode;
    this.inclusion = inclusion;

    this.spec = { ...DEFAULT_PHYSICS_SPEC, color: item.color };
    this.held = false;
    this.keyboard = false;
    this.pressStart = 0;
    this.startY = 0;
    this.currentY = 0;
    this.pointerPoint = null;
    this.lastHitWorld = null;
    this.dragTangent = [0, 0, 0];
    this.pointerNormal = [0, 1, 0];
    this.targetNormal = [0, 1, 0];
    this.haloEmbedding = null;
    this.pointer = { active: false, pressure: 0 };

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);

    this.body = new SoftBody(this.spec, item.shape);
    this.body.setPlasticMode(mode === "crispy");
    this.surface = createEmbeddedSurface(this.body.cage, 34);
    this.geometry = this.makeGeometry();
    this.visibleProbe = surfacePoint(this.surface, STANDARD_PRESS.logicalPoint);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setClearColor(0x000000, 0);

    this.mesh = new THREE.Mesh(
      this.geometry,
      new THREE.MeshPhysicalMaterial({
        color: this.spec.color,
        roughness: compilePhysicsSpec(this.spec).roughness,
        metalness: 0,
      })
    );
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.scene.add(this.mesh);

    this.addLightsAndFloor();
    this.rebuildCrispyShell();
    this.rebuildInnerCharms();
    this.rebuildSurfaceFX();
    this.updateMaterial();
    this.updateCamera();
    this.refreshSurface(0);
  }

  addLightsAndFloor() {
    this.scene.add(new THREE.HemisphereLight("#fff9f1", "#8594b3", 1.05));

    const key = new THREE.DirectionalLight("#fff5e8", 3.0);
    key.position.set(-3.8, 4.8, 1.8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 4;
    key.shadow.camera.bottom = -4;
    key.shadow.bias = -0.0002;
    key.shadow.normalBias = 0.02;
    key.shadow.radius = 3;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight("#e5eeff", 0.65);
    fill.position.set(3, 2.5, 4);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight("#ece8ff", 0.9);
    rim.position.set(1, 4, -4);
    this.scene.add(rim);

    this.shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.ShadowMaterial({ color: "#324c83", opacity: 0.1 })
    );
    this.shadowFloor.rotation.x = -Math.PI / 2;
    this.shadowFloor.receiveShadow = true;
    this.scene.add(this.shadowFloor);

    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d");
    const gradient = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(49,68,113,.22)");
    gradient.addColorStop(0.5, "rgba(49,68,113,.12)");
    gradient.addColorStop(1, "rgba(49,68,113,0)");
    sctx.fillStyle = gradient;
    sctx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    this.contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.5, 3.5),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    this.contactShadow.rotation.x = -Math.PI / 2;
    this.contactShadow.position.y = 0.012;
    this.scene.add(this.contactShadow);

    this.glassPlinth = new THREE.Mesh(
      new THREE.CircleGeometry(3.0, 64),
      new THREE.MeshStandardMaterial({ map: createMinimalGlassPlinthTexture(), roughness: 0.92 })
    );
    this.glassPlinth.rotation.x = -Math.PI / 2;
    this.glassPlinth.position.y = 0.018;
    this.glassPlinth.visible = false;
    this.glassPlinth.receiveShadow = true;
    this.scene.add(this.glassPlinth);

    this.halo = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.19, 48, 1, Math.PI * 0.15, Math.PI * 1.7),
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthTest: false,
      })
    );
    this.halo.visible = false;
    this.halo.renderOrder = 3;
    this.scene.add(this.halo);
  }

  makeGeometry() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(this.surface.rest.slice(), 3));
    const colors = new Float32Array(this.surface.rest.length).fill(1);
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const vCount = this.surface.rest.length / 3;
    const uv = new Float32Array(vCount * 2);
    for (let i = 0; i < vCount; i += 1) {
      const lx = this.surface.logical[i * 3];
      const ly = this.surface.logical[i * 3 + 1];
      const lz = this.surface.logical[i * 3 + 2];
      uv[i * 2] = (Math.atan2(lz, lx) / (2 * Math.PI) + 0.5) * 4;
      uv[i * 2 + 1] = ((ly + 1) / 2) * 4;
    }
    geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    geometry.setIndex(new THREE.BufferAttribute(this.surface.indices, 1));
    geometry.computeVertexNormals();
    this.referenceNormals = geometry.getAttribute("normal").array.slice();
    geometry.computeBoundingSphere();
    return geometry;
  }

  ensureClayBumpTexture() {
    if (this.clayBumpTexture) return this.clayBumpTexture;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(256, 256);
    let seed = 7919;
    for (let i = 0; i < img.data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const v = 105 + (seed >>> 24) * 0.45;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    this.clayBumpTexture = tex;
    return tex;
  }

  updateCamera() {
    const targetY = this.body.cage.radii[1] * 0.95;
    const isPaw = this.item.shape === "kitty-paw";
    const camY = isPaw ? 3.15 : 4.3;
    this.camera.position.set(
      Math.sin(this.angle) * 5.3,
      targetY + (camY - targetY),
      Math.cos(this.angle) * 5.3
    );
    this.camera.lookAt(0, targetY, 0);
    this.camera.updateMatrixWorld();
  }

  resize(width, height) {
    if (!width || !height) return;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.updateCamera();
  }

  setTheme(isDark) {
    this.isDark = isDark;
    this.shadowFloor.material.opacity = isDark ? 0.28 : 0.1;
    this.contactShadow.material.opacity = isDark ? 0.45 : 1;
  }

  setConfig(item, mode, inclusion) {
    const shapeChanged = this.item.shape !== item.shape;
    const modeChanged = this.mode !== mode;
    const inclusionChanged = this.inclusion !== inclusion;
    const fxChanged = shapeChanged || this.item.hasFace !== item.hasFace || modeChanged;

    this.item = item;
    this.mode = mode;
    this.inclusion = inclusion;
    this.spec = { ...this.spec, color: item.color };

    if (shapeChanged) {
      this.rebuildBody();
    } else {
      this.body.setMaterial(this.spec);
      this.body.setPlasticMode(mode === "crispy");
      if (modeChanged) {
        this.body.reset();
        this.rebuildCrispyShell();
      }
      if (inclusionChanged) {
        this.rebuildInnerCharms();
      }
      if (fxChanged) {
        this.rebuildSurfaceFX();
      }
    }
    this.updateMaterial();
    this.refreshSurface(0);
  }

  rebuildBody() {
    const next = new SoftBody(this.spec, this.item.shape);
    next.setPlasticMode(this.mode === "crispy");
    const surface = createEmbeddedSurface(next.cage, 34);
    const oldGeometry = this.geometry;

    this.pointerUp();
    this.body = next;
    this.surface = surface;
    this.geometry = this.makeGeometry();
    this.mesh.geometry = this.geometry;
    oldGeometry.dispose();
    this.clock.pause();
    this.visibleProbe = surfacePoint(this.surface, STANDARD_PRESS.logicalPoint);
    this.updateCamera();
    this.rebuildCrispyShell();
    this.rebuildInnerCharms();
    this.rebuildSurfaceFX();
  }

  rebuildInnerCharms() {
    if (this.innerCharms) {
      this.scene.remove(this.innerCharms.group);
      this.innerCharms.dispose();
      this.innerCharms = undefined;
    }
    if (this.inclusion === "none") return;
    this.innerCharms = new InnerCharms(this.body.cage, this.inclusion, this.ensureEnvironment());
    this.scene.add(this.innerCharms.group);
    this.innerCharms.update(this.body.positions, 0, null);
  }

  rebuildCrispyShell() {
    if (this.crispyShell) {
      this.scene.remove(this.crispyShell.group);
      this.crispyShell.dispose();
      this.crispyShell = undefined;
    }
    if (this.mode !== "crispy") return;
    this.crispyShell = new CrispyShell(
      this.surface,
      this.item.crispyShellColor ?? this.item.color,
      this.item.crispyDoughColor ?? "#d6f5ff",
      this.item.crispyFractureColor,
      this.ensureEnvironment()
    );
    this.scene.add(this.crispyShell.group);
  }

  rebuildSurfaceFX() {
    if (this.surfaceFX) {
      this.scene.remove(this.surfaceFX.group);
      this.surfaceFX.dispose();
      this.surfaceFX = undefined;
    }
    if (this.mode === "crispy") return;
    this.surfaceFX = new SurfaceFX(this.surface, {
      hasFace: this.item.hasFace,
      mode: this.mode,
    });
    this.scene.add(this.surfaceFX.group);
    this.surfaceFX.update(
      this.geometry.getAttribute("position").array,
      this.geometry.getAttribute("normal").array
    );
  }

  ensureEnvironment() {
    if (!this.environment) {
      const generator = new THREE.PMREMGenerator(this.renderer);
      const room = new RoomEnvironment();
      this.environment = generator.fromScene(room, 0.04);
      room.dispose();
      generator.dispose();
    }
    return this.environment.texture;
  }

  updateMaterial() {
    const m = this.mesh.material;
    const crispy = this.mode === "crispy";
    const glass = this.mode === "glass";
    const sparkle = this.mode === "sparkle";
    const hasInclusion = this.inclusion !== "none";

    if (crispy) {
      this.mesh.receiveShadow = false;
      m.color.set("#ffffff");
      m.vertexColors = true;
      m.emissive.set(this.item.crispyDoughColor ?? "#d6f5ff");
      m.emissiveIntensity = 0.16;
      // Slight jelly translucency on inner dough when an inclusion is hidden inside
      m.roughness = hasInclusion ? 0.42 : 0.9;
      m.bumpMap = this.ensureClayBumpTexture();
      m.bumpScale = hasInclusion ? 0.008 : 0.014;
      m.transmission = hasInclusion ? 0.46 : 0;
      m.ior = 1.36;
      m.thickness = 0.6;
      m.attenuationColor.set(this.item.crispyDoughColor ?? "#d6f5ff");
      m.attenuationDistance = hasInclusion ? 2.4 : Infinity;
      m.clearcoat = 0;
      m.clearcoatRoughness = 0.8;
      m.envMap = hasInclusion ? this.ensureEnvironment() : null;
      m.envMapIntensity = hasInclusion ? 0.55 : 0.18;
    } else {
      this.mesh.receiveShadow = true;
      m.vertexColors = false;
      m.emissive.set("#000000");
      m.emissiveIntensity = 0;
      m.bumpMap = null;
      m.color.set(this.spec.color);
      // In Sparkle mode with an inclusion, give soft milky-jelly translucency so charms peek through
      const jellySparkle = sparkle && hasInclusion;
      m.roughness = glass ? 0.09 : jellySparkle ? 0.22 : sparkle ? 0.4 : compilePhysicsSpec(this.spec).roughness;
      m.transmission = glass ? 0.91 : jellySparkle ? 0.62 : 0;
      m.ior = 1.38;
      m.thickness = glass ? 0.9 : 0.65;
      m.attenuationColor.set(this.spec.color);
      m.attenuationDistance = glass ? 2.8 : jellySparkle ? 2.2 : Infinity;
      m.clearcoat = glass ? 1 : sparkle ? 0.45 : 0;
      m.clearcoatRoughness = 0.12;
      m.envMapIntensity = glass ? 1.1 : jellySparkle ? 0.7 : 0.25;
      m.envMap = glass || jellySparkle ? this.ensureEnvironment() : null;
    }

    m.needsUpdate = true;
    this.glassPlinth.visible = glass;
  }

  rotate() {
    this.pointerUp();
    this.angle += Math.PI / 2;
    this.updateCamera();
  }

  reset() {
    this.pointerUp();
    this.body.reset();
    this.crispyShell?.reset();
    this.innerCharms?.reset();
    this.clock.pause();
    this.refreshSurface(0);
    this.onState("idle");
  }

  hit(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.raycaster.setFromCamera(
      new THREE.Vector2(
        ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
        1 - ((clientY - rect.top) / Math.max(rect.height, 1)) * 2
      ),
      this.camera
    );
    const hit = this.raycaster.intersectObject(this.mesh, false)[0];
    if (!hit?.face) return null;

    const attr = this.geometry.getAttribute("position");
    const { a, b, c } = hit.face;
    const va = new THREE.Vector3().fromBufferAttribute(attr, a);
    const vb = new THREE.Vector3().fromBufferAttribute(attr, b);
    const vc = new THREE.Vector3().fromBufferAttribute(attr, c);
    const bary = THREE.Triangle.getBarycoord(hit.point, va, vb, vc, new THREE.Vector3());
    if (!bary) return null;

    const ref = [0, 0, 0];
    for (let axis = 0; axis < 3; axis += 1) {
      ref[axis] =
        this.surface.rest[a * 3 + axis] * bary.x +
        this.surface.rest[b * 3 + axis] * bary.y +
        this.surface.rest[c * 3 + axis] * bary.z;
    }

    const normals = new THREE.BufferAttribute(this.referenceNormals, 3);
    const normal = new THREE.Vector3()
      .fromBufferAttribute(normals, a)
      .multiplyScalar(bary.x)
      .addScaledVector(new THREE.Vector3().fromBufferAttribute(normals, b), bary.y)
      .addScaledVector(new THREE.Vector3().fromBufferAttribute(normals, c), bary.z)
      .normalize();

    return {
      ref,
      normal: normal.toArray(),
      world: hit.point.clone(),
      embedding: { nodes: [a, b, c], weights: [bary.x, bary.y, bary.z] },
    };
  }

  moveHalo(world, normal) {
    this.halo.visible = true;
    const offset = this.crispyShell ? 0.072 : 0.022;
    this.halo.position.copy(world).addScaledVector(new THREE.Vector3(...normal), offset);
    this.halo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...normal));
  }

  pointerDown(clientX, clientY) {
    const hit = this.hit(clientX, clientY);
    if (!hit) return false;
    this.held = true;
    this.keyboard = false;
    this.pointer.active = true;
    this.pressStart = this.body.time;
    this.startY = clientY;
    this.currentY = clientY;
    this.pointerPoint = hit.ref;
    this.lastHitWorld = hit.world.clone();
    this.dragTangent = [0, 0, 0];
    this.pointerNormal = hit.normal;
    this.targetNormal = hit.normal;
    this.haloEmbedding = hit.embedding;
    this.moveHalo(hit.world, hit.normal);
    this.onState("pressing");
    return true;
  }

  pointerMove(clientX, clientY) {
    if (!this.held || this.keyboard) return;
    this.currentY = clientY;
    const hit = this.hit(clientX, clientY);
    if (hit) {
      if (this.lastHitWorld) {
        const dx = hit.world.x - this.lastHitWorld.x;
        const dy = hit.world.y - this.lastHitWorld.y;
        const dz = hit.world.z - this.lastHitWorld.z;
        const n = this.pointerNormal;
        const dot = dx * n[0] + dy * n[1] + dz * n[2];
        const tx = Math.max(-0.5, Math.min(0.5, (dx - dot * n[0]) * 6));
        const ty = Math.max(-0.5, Math.min(0.5, (dy - dot * n[1]) * 6));
        const tz = Math.max(-0.5, Math.min(0.5, (dz - dot * n[2]) * 6));
        this.dragTangent = [
          this.dragTangent[0] * 0.45 + tx * 0.55,
          this.dragTangent[1] * 0.45 + ty * 0.55,
          this.dragTangent[2] * 0.45 + tz * 0.55,
        ];
      }
      this.lastHitWorld = hit.world.clone();
      this.pointerPoint = hit.ref;
      this.targetNormal = hit.normal;
      this.haloEmbedding = hit.embedding;
      this.moveHalo(hit.world, this.pointerNormal);
    }
  }

  beginStandardPress() {
    this.held = true;
    this.keyboard = true;
    this.pointer.active = true;
    this.pressStart = this.body.time;
    this.haloEmbedding = this.visibleProbe;
    this.onState("pressing");
  }

  pointerUp() {
    this.held = false;
    this.keyboard = false;
    this.pointer.active = false;
    this.pointer.pressure = 0;
    this.pointerPoint = null;
    this.lastHitWorld = null;
    this.dragTangent = [0, 0, 0];
    this.body.setContact(null);
    this.halo.visible = false;
    this.haloEmbedding = null;
    this.onState("released");
  }

  getBeadContactInfo() {
    if (!this.held || !this.body.contact) return null;
    const world = this.lastHitWorld
      ? [this.lastHitWorld.x, this.lastHitWorld.y, this.lastHitWorld.z]
      : this.body.contact.point;
    return {
      active: true,
      world,
      normal: this.body.contact.normal,
      intensity: this.body.contact.intensity,
      tangent: this.dragTangent,
    };
  }

  refreshSurface(dt = 1 / 60) {
    const posAttr = this.geometry.getAttribute("position");
    embedSurface(this.body.cage, this.body.positions, this.surface, posAttr.array);
    posAttr.needsUpdate = true;
    this.geometry.computeVertexNormals();
    this.geometry.computeBoundingSphere();

    const normArr = this.geometry.getAttribute("normal").array;
    const colorAttr = this.geometry.getAttribute("color");

    if (this.crispyShell) {
      this.crispyShell.update(posAttr.array, normArr, colorAttr.array, dt);
      colorAttr.needsUpdate = true;
    }

    this.innerCharms?.update(this.body.positions, dt, this.getBeadContactInfo());
    this.surfaceFX?.update(posAttr.array, normArr);
  }

  update(elapsedSeconds) {
    const dt = Number.isFinite(elapsedSeconds) ? Math.min(0.05, Math.max(0, elapsedSeconds)) : FIXED_DT;
    const moving = this.held || this.body.maxDisplacement() > 1e-5;
    let crackedCountThisFrame = 0;
    let microCreakedThisFrame = false;

    if (!moving) {
      this.clock.pause();
    } else {
      this.clock.advance(elapsedSeconds, () => {
        if (this.held) {
          const age = this.body.time - this.pressStart;
          if (this.keyboard) {
            this.body.setContact(standardContact(this.body.cage, age));
          } else if (this.pointerPoint) {
            const blend = 1 - Math.exp(-FIXED_DT / 0.12);
            const n = this.pointerNormal.map((v, i) => v + (this.targetNormal[i] - v) * blend);
            const length = Math.hypot(...n) || 1;
            this.pointerNormal = n.map((v) => v / length);
            this.body.setContact({
              point: this.pointerPoint,
              normal: this.pointerNormal,
              tangent: this.dragTangent,
              intensity: pressureAt(age, (this.currentY - this.startY) / 220),
              sustain: sustainedPressureAt(age),
            });
          }
        }
        this.dragTangent[0] *= 0.92;
        this.dragTangent[1] *= 0.92;
        this.dragTangent[2] *= 0.92;
        this.body.step();
        if (this.crispyShell && this.body.contact) {
          const res = this.crispyShell.applyContact(
            this.body.contact.point,
            this.body.contact.normal,
            this.body.contact.intensity,
            FIXED_DT,
            this.dragTangent
          );
          crackedCountThisFrame += res.newlyCrackedCount;
          if (res.microCreaked) microCreakedThisFrame = true;
          this.onMergedChange?.(res.mergedRatio);
        }
      });
      this.refreshSurface(dt);
    }

    if (!moving) {
      if (this.crispyShell) {
        this.crispyShell.update(
          this.geometry.getAttribute("position").array,
          this.geometry.getAttribute("normal").array,
          null,
          dt
        );
      }
      if (this.innerCharms) {
        this.innerCharms.update(this.body.positions, dt, null);
      }
    }

    if (crackedCountThisFrame > 0) {
      this.onCrack?.(crackedCountThisFrame);
    } else if (microCreakedThisFrame) {
      this.onMicroCreak?.();
    }

    const intensity = this.body.contact?.intensity ?? 0;
    this.pointer.pressure = intensity;
    this.soundFeedback?.(intensity);

    if (this.haloEmbedding) {
      const world = new THREE.Vector3();
      const normal = new THREE.Vector3();
      const posAttr = this.geometry.getAttribute("position");
      const normAttr = this.geometry.getAttribute("normal");
      for (let i = 0; i < 3; i += 1) {
        world.addScaledVector(
          new THREE.Vector3().fromBufferAttribute(posAttr, this.haloEmbedding.nodes[i]),
          this.haloEmbedding.weights[i]
        );
        normal.addScaledVector(
          new THREE.Vector3().fromBufferAttribute(normAttr, this.haloEmbedding.nodes[i]),
          this.haloEmbedding.weights[i]
        );
      }
      this.moveHalo(world, normal.normalize().toArray());
    }

    this.renderer.render(this.scene, this.camera);

    if (!this.held && this.body.maxDisplacement() < 0.009) {
      this.onState("idle");
    }
  }

  dispose() {
    this.disposed = true;
    this.crispyShell?.dispose();
    this.innerCharms?.dispose();
    this.clayBumpTexture?.dispose();
    this.surfaceFX?.dispose();
    this.environment?.dispose();
    this.shadowFloor.geometry.dispose();
    this.shadowFloor.material.dispose();
    this.contactShadow.geometry.dispose();
    this.contactShadow.material.map?.dispose();
    this.contactShadow.material.dispose();
    this.glassPlinth.geometry.dispose();
    this.glassPlinth.material.map?.dispose();
    this.glassPlinth.material.dispose();
    this.halo.geometry.dispose();
    this.halo.material.dispose();
    this.geometry.dispose();
    this.mesh.material.dispose();
    this.renderer.dispose();
  }
}
