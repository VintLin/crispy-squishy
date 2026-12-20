import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { DEFAULT_PHYSICS_SPEC, compilePhysicsSpec } from "./catalog";
import { CrispyShell } from "./crispyShell";
import { InnerCharms } from "./innerCharms";
import { SurfaceFX } from "./surfaceFX";
import { createEmbeddedSurface, embedSurface, facePoint, surfacePoint } from "./volumeMesh";
import {
  FIXED_DT,
  FixedClock,
  STANDARD_PRESS,
  SoftBody,
  pressureAt,
  standardContact,
  sustainedPressureAt,
} from "./xpbdSolver";

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function getShapeColorFn(shape) {
  if (shape === "croissant") {
    const deepBake = new THREE.Color("#a84b10");
    const golden = new THREE.Color("#dd8529");
    const butterCrease = new THREE.Color("#ffe5a6");
    const hornToast = new THREE.Color("#8e3c0b");
    return (lx, ly, lz, out) => {
      const py = ly * Math.sqrt(Math.max(0, 1 - (lz * lz) / 2));
      const pz = lz * Math.sqrt(Math.max(0, 1 - (ly * ly) / 2));
      const signX = Math.tanh(lx * 5.0);
      const spiralOffset = (0.4 * pz + 0.12 * py) * signX;
      const phase = 6.0 * Math.PI * lx - spiralOffset;
      const shingled = phase - 0.3 * Math.sin(phase) * signX;
      const puff = Math.pow(0.5 + 0.5 * Math.cos(shingled), 0.66);

      // Deep tucked creases stay pale flaky butter-yellow; top crests get caramelized oven-brown eggwash!
      const creaseMask = 1 - smoothstep(0.06, 0.42, puff);
      const crownBake = smoothstep(0.05, 0.85, py) * smoothstep(0.45, 0.96, puff);
      const tipBake = smoothstep(0.66, 0.98, Math.abs(lx)) * smoothstep(-0.3, 0.5, py);

      out.copy(golden);
      if (creaseMask > 0.001) {
        out.lerp(butterCrease, creaseMask * 0.82);
      }
      if (crownBake > 0.001) {
        out.lerp(deepBake, crownBake * 0.62);
      }
      if (tipBake > 0.001) {
        out.lerp(hornToast, tipBake * 0.45);
      }
      return out;
    };
  }

  if (shape === "strawberry-mochi") {
    const mochiWhite = new THREE.Color("#fff7f4");
    const mochiBlush = new THREE.Color("#ffdce6");
    const jamRim = new THREE.Color("#b5233c");
    const berryRed = new THREE.Color("#df1f3a");
    const berryHighlight = new THREE.Color("#ff4e64");
    return (lx, ly, lz, out) => {
      const sy = ly * Math.sqrt(Math.max(0, 1 - (lx * lx) / 2 - (lz * lz) / 2 + (lx * lx * lz * lz) / 3));
      const berryMask = smoothstep(0.39, 0.47, sy);
      const blushGlow = Math.exp(-(((sy - 0.18) / 0.34) ** 2)) * (1 - berryMask);
      const collarShadow = Math.exp(-(((sy - 0.41) / 0.05) ** 2));
      const apexBright = smoothstep(0.62, 0.98, sy);

      out.copy(mochiWhite);
      if (blushGlow > 0.001) {
        out.lerp(mochiBlush, blushGlow * 0.42);
      }
      if (berryMask > 0.001) {
        out.lerp(berryRed, berryMask);
        if (apexBright > 0.001) {
          out.lerp(berryHighlight, apexBright * 0.34);
        }
      }
      if (collarShadow > 0.001) {
        out.lerp(jamRim, collarShadow * 0.48);
      }
      return out;
    };
  }

  if (shape === "macaron") {
    const topShell = new THREE.Color("#f59ec2");
    const topGloss = new THREE.Color("#ffc3dc");
    const topPied = new THREE.Color("#ffd2e3");
    const botShell = new THREE.Color("#90baf5");
    const botPied = new THREE.Color("#cde0ff");
    const cream = new THREE.Color("#fff6de");
    const seamTint = new THREE.Color("#e8d4b5");
    return (lx, ly, lz, out) => {
      const ay = Math.abs(ly);
      const isTop = smoothstep(-0.04, 0.04, ly);
      const shellBase = out.copy(botShell).lerp(topShell, isTop);
      if (isTop > 0.5) {
        const crown = smoothstep(0.65, 1.0, ly);
        shellBase.lerp(topGloss, crown * 0.25);
      }

      // Lighter foamy meringue pied band around ay ∈ [0.23, 0.46]
      const piedMask = Math.exp(-(((ay - 0.35) / 0.085) ** 2));
      if (piedMask > 0.001) {
        const piedColor = isTop > 0.5 ? topPied : botPied;
        shellBase.lerp(piedColor, piedMask * 0.72);
      }

      // Crisp plump vanilla buttercream sandwich band around ay < 0.22
      const creamMask = 1 - smoothstep(0.18, 0.24, ay);
      if (creamMask > 0.001) {
        shellBase.lerp(cream, creamMask * 0.96);
      }
      // Subtle shading right along the shell-cream seams
      const seam = Math.exp(-(((ay - 0.215) / 0.028) ** 2));
      if (seam > 0.001) {
        shellBase.lerp(seamTint, seam * 0.42);
      }
      return out;
    };
  }

  if (shape === "chestnut") {
    const mahogany = new THREE.Color("#6b2a12");
    const darkStreak = new THREE.Color("#441707");
    const warmShoulder = new THREE.Color("#94411b");
    const hilumLight = new THREE.Color("#dec196");
    const hilumEdge = new THREE.Color("#b89162");
    const roastLip = new THREE.Color("#331105");
    const kernelGold = new THREE.Color("#f5c23d");
    const kernelBright = new THREE.Color("#ffe688");
    return (lx, ly, lz, out) => {
      const sx = lx * Math.sqrt(Math.max(0, 1 - (ly * ly) / 2 - (lz * lz) / 2 + (ly * ly * lz * lz) / 3));
      const sy = ly * Math.sqrt(Math.max(0, 1 - (lz * lz) / 2 - (lx * lx) / 2 + (lz * lz * lx * lx) / 3));
      const sz = lz * Math.sqrt(Math.max(0, 1 - (lx * lx) / 2 - (ly * ly) / 2 + (lx * lx * ly * ly) / 3));
      const angle = Math.atan2(sz, sx);

      // Rich glossy mahogany with subtle natural vertical chestnut striations
      const streak = 0.5 + 0.5 * Math.sin(angle * 18 + Math.sin(angle * 5) * 1.4);
      const shoulder = smoothstep(-0.2, 0.55, sy) * (1 - smoothstep(0.65, 0.96, sy));
      out.copy(mahogany).lerp(darkStreak, streak * 0.34).lerp(warmShoulder, shoulder * 0.28);

      // Matte light-oatmeal hilum base (果蒂托面) wrapping noticeably up the lower collar
      const wavyBorder = -0.35 + 0.05 * Math.sin(angle * 6 + 0.4) + 0.03 * Math.cos(angle * 11);
      const hilumMask = 1 - smoothstep(wavyBorder - 0.04, wavyBorder + 0.05, sy);
      const hilumRim = Math.exp(-(((sy - wavyBorder) / 0.045) ** 2));
      if (hilumRim > 0.001) {
        out.lerp(hilumEdge, hilumRim * 0.55);
      }
      if (hilumMask > 0.001) {
        const grain = 0.5 + 0.5 * Math.sin(sx * 24) * Math.cos(sz * 24);
        out.lerp(hilumLight, hilumMask * (0.88 + 0.1 * grain));
      }

      // Signature front roasted smile split ("开口笑") revealing golden roasted kernel
      const crackLine = 0.06 - 0.14 * sx * sx;
      const crackDist = Math.abs(sy - crackLine);
      const crackSpan = 1 - smoothstep(0.4, 0.65, Math.abs(sx));
      const frontMask = smoothstep(0.22, 0.55, sz);
      const splitLip =
        Math.exp(-(((crackDist - 0.095) / 0.035) ** 2)) * crackSpan * frontMask;
      const kernelMask =
        (1 - smoothstep(0.05, 0.09, crackDist)) * crackSpan * frontMask;
      const kernelCore =
        (1 - smoothstep(0.0, 0.055, crackDist)) * crackSpan * frontMask;

      if (splitLip > 0.001) {
        out.lerp(roastLip, splitLip * 0.78);
      }
      if (kernelMask > 0.001) {
        out.lerp(kernelGold, kernelMask * 0.95);
        out.lerp(kernelBright, kernelCore * 0.52);
      }
      return out;
    };
  }

  if (shape === "jelly-bear") {
    const mintBody = new THREE.Color("#45cfc4");
    const mintDeep = new THREE.Color("#229e95");
    const mintCream = new THREE.Color("#c6faf2");
    return (lx, ly, lz, out) => {
      const px = lx * Math.sqrt(Math.max(0, 1 - (ly * ly) / 2));
      const py = ly * Math.sqrt(Math.max(0, 1 - (lx * lx) / 2));
      const bx = 0.18 * lx + 0.82 * px;
      const by = 0.18 * ly + 0.82 * py;
      const front = smoothstep(0.15, 0.65, lz);

      // Subtle depth tint at neck waist & ear edges
      const neckShade = Math.exp(-(((by - 0.18) / 0.14) ** 2));
      out.copy(mintBody).lerp(mintDeep, neckShade * 0.34);

      // Cute lighter mint-cream muzzle, tummy patch, inner ears, and front paw pads
      const muzzlePatch = Math.exp(-((bx / 0.24) ** 2 + ((by - 0.42) / 0.16) ** 2)) * front;
      const tummyPatch = Math.exp(-((bx / 0.34) ** 2 + ((by + 0.38) / 0.25) ** 2)) * front;
      const innerEars =
        (Math.exp(-(((bx + 0.47) / 0.13) ** 2 + ((by - 0.86) / 0.16) ** 2)) +
          Math.exp(-(((bx - 0.47) / 0.13) ** 2 + ((by - 0.86) / 0.16) ** 2))) *
        front;
      const footPads =
        (Math.exp(-(((bx + 0.5) / 0.16) ** 2 + ((by + 0.78) / 0.14) ** 2)) +
          Math.exp(-(((bx - 0.5) / 0.16) ** 2 + ((by + 0.78) / 0.14) ** 2))) *
        front;

      const lightMix = Math.min(1, muzzlePatch * 0.72 + tummyPatch * 0.55 + innerEars * 0.62 + footPads * 0.55);
      if (lightMix > 0.001) {
        out.lerp(mintCream, lightMix);
      }
      return out;
    };
  }

  if (shape === "tomato") {
    const ripeRed = new THREE.Color("#ef4338");
    const deepGroove = new THREE.Color("#c9261f");
    const stemGreen = new THREE.Color("#7bb852");
    return (lx, ly, lz, out) => {
      const sx = lx * Math.sqrt(Math.max(0, 1 - (ly * ly) / 2 - (lz * lz) / 2 + (ly * ly * lz * lz) / 3));
      const sy = ly * Math.sqrt(Math.max(0, 1 - (lz * lz) / 2 - (lx * lx) / 2 + (lz * lz * lx * lx) / 3));
      const sz = lz * Math.sqrt(Math.max(0, 1 - (lx * lx) / 2 - (ly * ly) / 2 + (lx * lx * ly * ly) / 3));
      const angle = Math.atan2(sz, sx);
      const rho = Math.hypot(sx, sz);
      const groove = (0.5 - 0.5 * Math.cos(5 * angle)) * Math.min(1, rho * 1.3);
      const dimple = Math.exp(-(rho * rho) / 0.055) * smoothstep(0.55, 0.95, sy);
      out.copy(ripeRed).lerp(deepGroove, groove * 0.24).lerp(stemGreen, dimple * 0.45);
      return out;
    };
  }

  if (shape === "shrimp") {
    const coral = new THREE.Color("#f35b36");
    const cream = new THREE.Color("#fff3e4");
    const tailRed = new THREE.Color("#e9472c");
    return (lx, ly, lz, out) => {
      // Alternating cooked-shrimp red/coral and creamy-white bands along spine (lx)
      const wave = Math.sin((lx + 0.18) * Math.PI * 3.5);
      const band = smoothstep(-0.22, 0.22, wave);
      // Belly (inner curve, lz < 0) stays slightly paler creamy-white; back & tail richer coral-red
      const dorsal = smoothstep(-0.45, 0.45, lz);
      const tailTint = smoothstep(0.55, 0.96, lx);
      const redWeight = Math.min(1, band * (0.68 + 0.32 * dorsal) + tailTint * 0.55);
      out.copy(cream).lerp(coral, redWeight);
      if (tailTint > 0.01) {
        out.lerp(tailRed, tailTint * 0.45);
      }
      return out;
    };
  }

  if (shape === "fried-egg") {
    const white = new THREE.Color("#fdf7e8");
    const rim = new THREE.Color("#d99e46");
    const yolk = new THREE.Color("#ff9608");
    const yolkCenter = new THREE.Color("#ff6d00");
    return (lx, ly, lz, out) => {
      const r = Math.hypot(lx, lz);
      const isTop = smoothstep(-0.04, 0.16, ly);
      const yolkMask = (1 - smoothstep(0.35, 0.42, r)) * isTop;
      const yolkCore = (1 - smoothstep(0.0, 0.28, r)) * yolkMask;
      const rimMask = smoothstep(0.74, 1.0, r);
      out.copy(white).lerp(rim, rimMask * 0.62);
      if (yolkMask > 0.001) {
        out.lerp(yolk, yolkMask);
        out.lerp(yolkCenter, yolkCore * 0.52);
      }
      return out;
    };
  }

  return null;
}

function sampleSurfaceAnchor(binding, positions, normals) {
  let px = 0;
  let py = 0;
  let pz = 0;
  let nx = 0;
  let ny = 0;
  let nz = 0;
  for (let k = 0; k < 3; k += 1) {
    const idx = binding.nodes[k] * 3;
    const w = binding.weights[k];
    px += positions[idx] * w;
    py += positions[idx + 1] * w;
    pz += positions[idx + 2] * w;
    nx += normals[idx] * w;
    ny += normals[idx + 1] * w;
    nz += normals[idx + 2] * w;
  }
  const nLen = Math.hypot(nx, ny, nz) || 1;
  return {
    pos: new THREE.Vector3(px, py, pz),
    normal: new THREE.Vector3(nx / nLen, ny / nLen, nz / nLen),
  };
}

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
    this.foodDetails = undefined;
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
    this.pointerNormal = [0, 1, 0];
    this.targetNormal = [0, 1, 0];
    this.haloEmbedding = null;
    this.pointer = { active: false, pressure: 0 };
    this.pointerContacts = new Map();

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);

    this.body = new SoftBody(this.spec, item.shape);
    this.body.setPlasticMode(mode === "crispy");
    this.surface = createEmbeddedSurface(this.body.cage, 96);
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
    this.rebuildFoodDetails();
    this.updateMaterial();
    this.updateCamera();
    this.refreshSurface(0);
  }

  addLightsAndFloor() {
    this.scene.add(new THREE.HemisphereLight("#fff9f1", "#8594b3", 1.05));

    const key = new THREE.DirectionalLight("#fff5e8", 2.5);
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

    const fill = new THREE.DirectionalLight("#e5eeff", 0.48);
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
    const isBear = this.item.shape === "jelly-bear";
    const isPortrait = this.camera.aspect < 0.85;
    this.camera.fov = isPortrait ? 42 : 36;
    this.camera.updateProjectionMatrix();
    const camY = isPortrait
      ? isPaw
        ? 3.45
        : isBear
          ? 3.15
          : 3.7
      : isPaw
        ? 3.15
        : isBear
          ? 2.75
          : 4.25;
    const dist = (isBear ? 5.85 : 5.3) * (isPortrait ? 1.72 : 1);
    this.camera.position.set(
      Math.sin(this.angle) * dist,
      targetY + (camY - targetY),
      Math.cos(this.angle) * dist
    );
    this.camera.lookAt(0, isBear ? targetY * 0.92 : targetY, 0);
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
    const surface = createEmbeddedSurface(next.cage, 96);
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
    this.rebuildFoodDetails();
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
      this.ensureEnvironment(),
      getShapeColorFn(this.item.shape)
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

  rebuildFoodDetails() {
    if (this.foodDetails) {
      this.scene.remove(this.foodDetails);
      this.foodDetails.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material?.dispose();
        }
      });
      this.foodDetails = undefined;
    }
    this.foodAttachments = [];

    if (!["tomato", "shrimp", "strawberry-mochi", "chestnut", "jelly-bear"].includes(this.item.shape)) return;

    this.foodDetails = new THREE.Group();
    this.foodDetails.renderOrder = 4;
    this.scene.add(this.foodDetails);

    const addAttachment = (anchor, object, { align = "up", offsetCrispy = 0.048, offsetBase = 0.004 } = {}) => {
      this.foodDetails.add(object);
      this.foodAttachments.push({ anchor, object, align, offsetCrispy, offsetBase });
    };

    if (this.item.shape === "strawberry-mochi") {
      // Delicate golden-cream strawberry seeds distributed evenly across the exposed red berry dome
      const seedMat = new THREE.MeshPhysicalMaterial({
        color: "#fae08c",
        roughness: 0.42,
        clearcoat: 0.35,
      });
      const seedGeo = new THREE.SphereGeometry(0.024, 8, 6);
      const seedSpots = [
        [0, 0.46],
        [0.44, 0.36],
        [-0.44, 0.36],
        [0.72, 0.08],
        [-0.72, 0.08],
        [0.34, -0.44],
        [-0.34, -0.44],
        [0.74, -0.34],
        [-0.74, -0.34],
        [0.24, 0.78],
        [-0.24, 0.78],
        [0.64, 0.62],
        [-0.64, 0.62],
        [0, -0.74],
        [0.18, 0.14],
        [-0.18, 0.14],
      ];
      for (const [u, v] of seedSpots) {
        const holder = new THREE.Group();
        const seed = new THREE.Mesh(seedGeo, seedMat);
        seed.scale.set(0.72, 1.32, 0.45);
        holder.add(seed);
        addAttachment(facePoint(this.surface, 1, 1, u, v), holder, {
          align: "front",
          offsetCrispy: 0.052,
          offsetBase: 0.008,
        });
      }

      // Fresh curved green strawberry/mint leaves tucked gracefully right at the mochi-berry collar
      const leafMat = new THREE.MeshPhysicalMaterial({
        color: "#43a853",
        roughness: 0.44,
        clearcoat: 0.28,
      });
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.quadraticCurveTo(0.09, 0.09, 0.055, 0.24);
      leafShape.quadraticCurveTo(0.015, 0.31, 0, 0.34);
      leafShape.quadraticCurveTo(-0.015, 0.31, -0.055, 0.24);
      leafShape.quadraticCurveTo(-0.09, 0.09, 0, 0);
      const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
        depth: 0.02,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 2,
        bevelSize: 0.009,
        bevelThickness: 0.009,
      });
      const lPos = leafGeo.getAttribute("position");
      for (let i = 0; i < lPos.count; i += 1) {
        const y = lPos.getY(i);
        const z = lPos.getZ(i);
        lPos.setZ(i, z - y * y * 0.42);
      }
      leafGeo.computeVertexNormals();

      // Unified 3-leaf mint/strawberry garnish sprig anchored right at the mochi-berry collar!
      const sprig = new THREE.Group();
      const sprigAngles = [
        { rotX: 0.95, rotZ: -0.35, scale: 1.05 },
        { rotX: 1.12, rotZ: -1.12, scale: 0.88 },
        { rotX: 1.1, rotZ: 0.42, scale: 0.85 },
      ];
      for (const spec of sprigAngles) {
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        leaf.rotation.x = spec.rotX;
        leaf.rotation.z = spec.rotZ;
        leaf.scale.setScalar(spec.scale);
        leaf.castShadow = true;
        sprig.add(leaf);
      }
      const stemDot = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), leafMat);
      stemDot.position.set(0, 0, 0.01);
      sprig.add(stemDot);
      addAttachment(facePoint(this.surface, 2, 1, 0.48, 0.5), sprig, {
        align: "front",
        offsetCrispy: 0.054,
        offsetBase: 0.01,
      });
    }

    if (this.item.shape === "chestnut") {
      // Tiny authentic fuzzy pale-tan chestnut apex point (栗尖小毛簇) perched at the onion tip
      const tuftGroup = new THREE.Group();
      const tuftMat = new THREE.MeshStandardMaterial({
        color: "#cbb089",
        roughness: 0.92,
      });
      const tipMat = new THREE.MeshStandardMaterial({
        color: "#6b381e",
        roughness: 0.72,
      });
      const baseTip = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 12), tipMat);
      baseTip.position.y = 0.06;
      baseTip.castShadow = true;
      tuftGroup.add(baseTip);

      for (let i = 0; i < 3; i += 1) {
        const a = (i / 3) * Math.PI * 2;
        const wisp = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.11, 8), tuftMat);
        wisp.position.set(Math.cos(a) * 0.022, 0.145, Math.sin(a) * 0.022);
        wisp.rotation.z = -Math.cos(a) * 0.28;
        wisp.rotation.x = Math.sin(a) * 0.28;
        tuftGroup.add(wisp);
      }
      addAttachment(facePoint(this.surface, 1, 1, 0, 0), tuftGroup, {
        align: "up",
        offsetCrispy: 0.044,
        offsetBase: -0.004,
      });
    }

    if (this.item.shape === "jelly-bear") {
      // Individually surface-anchored glossy bear eyes, oval bear nose on the sculpted muzzle,
      // and a cute curved "w" bear smile — oriented cleanly in tangent space so they ride every squish.
      const inkMat = new THREE.MeshPhysicalMaterial({
        color: "#1b3336",
        roughness: 0.12,
        clearcoat: 0.95,
        clearcoatRoughness: 0.08,
      });
      const gleamMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });

      for (const side of [-1, 1]) {
        const eyeGroup = new THREE.Group();
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.054, 14, 12), inkMat);
        eye.scale.set(1.0, 1.08, 0.58);
        eyeGroup.add(eye);
        const gleam = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 8), gleamMat);
        gleam.position.set(-0.016, 0.018, 0.028);
        eyeGroup.add(gleam);
        addAttachment(facePoint(this.surface, 2, 1, side * 0.3, 0.58), eyeGroup, {
          align: "front",
          offsetCrispy: 0.052,
          offsetBase: 0.008,
        });
      }

      // Cute glossy bear nose right on the tip of the sculpted muzzle
      const noseGroup = new THREE.Group();
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.064, 14, 12), inkMat);
      nose.scale.set(1.22, 0.84, 0.62);
      noseGroup.add(nose);
      const noseGleam = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), gleamMat);
      noseGleam.position.set(-0.02, 0.018, 0.035);
      noseGroup.add(noseGleam);
      addAttachment(facePoint(this.surface, 2, 1, 0, 0.46), noseGroup, {
        align: "front",
        offsetCrispy: 0.056,
        offsetBase: 0.01,
      });

      // Tiny curved bear "w" smile sitting cleanly in front of the muzzle
      const smileGroup = new THREE.Group();
      const leftArc = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.075, 0.014, 0.028),
        new THREE.Vector3(-0.036, -0.038, 0.032),
        new THREE.Vector3(0, 0.01, 0.032)
      );
      const rightArc = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0.01, 0.032),
        new THREE.Vector3(0.036, -0.038, 0.032),
        new THREE.Vector3(0.075, 0.014, 0.028)
      );
      smileGroup.add(new THREE.Mesh(new THREE.TubeGeometry(leftArc, 10, 0.015, 8, false), inkMat));
      smileGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rightArc, 10, 0.015, 8, false), inkMat));
      addAttachment(facePoint(this.surface, 2, 1, 0, 0.36), smileGroup, {
        align: "front",
        offsetCrispy: 0.056,
        offsetBase: 0.012,
      });
    }

    if (this.item.shape === "tomato") {
      const calyxGroup = new THREE.Group();

      const leafMat = new THREE.MeshPhysicalMaterial({
        color: "#43a148",
        roughness: 0.48,
        clearcoat: 0.22,
        clearcoatRoughness: 0.35,
      });
      const stemMat = new THREE.MeshPhysicalMaterial({
        color: "#36853c",
        roughness: 0.56,
        clearcoat: 0.18,
      });

      // 5 graceful curved calyx sepals radiating from the top dimple
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.quadraticCurveTo(0.085, 0.11, 0.055, 0.28);
      leafShape.quadraticCurveTo(0.015, 0.38, 0, 0.44);
      leafShape.quadraticCurveTo(-0.015, 0.38, -0.055, 0.28);
      leafShape.quadraticCurveTo(-0.085, 0.11, 0, 0);

      const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
        depth: 0.028,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 3,
        bevelSize: 0.012,
        bevelThickness: 0.012,
      });
      // Bend each leaf slightly downward along its length so it hugs the tomato shoulder
      const lPos = leafGeo.getAttribute("position");
      for (let i = 0; i < lPos.count; i += 1) {
        const y = lPos.getY(i);
        const z = lPos.getZ(i);
        lPos.setZ(i, z - y * y * 0.48);
      }
      leafGeo.computeVertexNormals();

      for (let i = 0; i < 5; i += 1) {
        const angle = (i / 5) * Math.PI * 2 + 0.2;
        const pivot = new THREE.Group();
        pivot.rotation.y = angle;
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        leaf.rotation.x = Math.PI / 2 - 0.06;
        leaf.position.set(0, 0.055, 0.01);
        leaf.castShadow = true;
        leaf.receiveShadow = true;
        pivot.add(leaf);
        calyxGroup.add(pivot);
      }

      // Organic slightly curved green stem rising from center of calyx
      const stemCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, -0.02, 0),
        new THREE.Vector3(0.03, 0.14, -0.01),
        new THREE.Vector3(0.09, 0.28, -0.03)
      );
      const stemGeo = new THREE.TubeGeometry(stemCurve, 12, 0.048, 10, false);
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.castShadow = true;
      calyxGroup.add(stem);

      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), stemMat);
      cap.position.set(0.09, 0.28, -0.03);
      calyxGroup.add(cap);

      addAttachment(facePoint(this.surface, 1, 1, 0, 0), calyxGroup, {
        align: "up",
        offsetCrispy: 0.048,
        offsetBase: 0.004,
      });
    }

    if (this.item.shape === "shrimp") {
      const tailGroup = new THREE.Group();

      const finMat = new THREE.MeshPhysicalMaterial({
        color: "#e84a2d",
        roughness: 0.32,
        clearcoat: 0.45,
        clearcoatRoughness: 0.2,
      });

      // Cute twin shrimp tail-fin petals anchored to the tail tip
      const finShape = new THREE.Shape();
      finShape.moveTo(0, 0);
      finShape.quadraticCurveTo(0.11, 0.09, 0.09, 0.26);
      finShape.quadraticCurveTo(0.03, 0.34, 0, 0.36);
      finShape.quadraticCurveTo(-0.03, 0.34, -0.09, 0.26);
      finShape.quadraticCurveTo(-0.11, 0.09, 0, 0);

      const finGeo = new THREE.ExtrudeGeometry(finShape, {
        depth: 0.032,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.014,
        bevelThickness: 0.014,
      });
      finGeo.center();

      for (const side of [-1, 1]) {
        const fin = new THREE.Mesh(finGeo, finMat);
        fin.position.set(side * 0.12, 0.13, 0);
        fin.rotation.z = -side * 0.42;
        fin.rotation.x = 0.22;
        fin.castShadow = true;
        fin.receiveShadow = true;
        tailGroup.add(fin);
      }

      addAttachment(facePoint(this.surface, 0, 1, 0, 0), tailGroup, {
        align: "up",
        offsetCrispy: 0.048,
        offsetBase: 0.004,
      });
    }

    this.updateFoodDetails();
  }

  updateFoodDetails() {
    if (!this.foodDetails || !this.foodAttachments?.length) return;
    const posArr = this.geometry.getAttribute("position").array;
    const normArr = this.geometry.getAttribute("normal").array;
    const upRef = new THREE.Vector3(0, 1, 0);
    const fallbackUp = new THREE.Vector3(0, 0, -1);
    const right = new THREE.Vector3();
    const up = new THREE.Vector3();
    const basisMat = new THREE.Matrix4();

    for (const item of this.foodAttachments) {
      const { pos, normal } = sampleSurfaceAnchor(item.anchor, posArr, normArr);
      const offset = this.crispyShell ? item.offsetCrispy : item.offsetBase;
      item.object.position.copy(pos).addScaledVector(normal, offset);
      if (item.align === "front") {
        const ref = Math.abs(normal.y) > 0.96 ? fallbackUp : upRef;
        right.crossVectors(ref, normal).normalize();
        up.crossVectors(normal, right).normalize();
        basisMat.makeBasis(right, up, normal);
        item.object.quaternion.setFromRotationMatrix(basisMat);
      } else {
        item.object.quaternion.setFromUnitVectors(upRef, normal);
      }
    }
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
      const colorFn = getShapeColorFn(this.item.shape);
      if (colorFn) {
        const colorAttr = this.geometry.getAttribute("color");
        const vCount = this.surface.rest.length / 3;
        const tmp = new THREE.Color();
        for (let v = 0; v < vCount; v += 1) {
          colorFn(
            this.surface.logical[v * 3],
            this.surface.logical[v * 3 + 1],
            this.surface.logical[v * 3 + 2],
            tmp
          );
          colorAttr.setXYZ(v, tmp.r, tmp.g, tmp.b);
        }
        colorAttr.needsUpdate = true;
        m.vertexColors = true;
        m.color.set("#ffffff");
      } else {
        m.vertexColors = false;
        m.color.set(this.spec.color);
      }
      m.emissive.set("#000000");
      m.emissiveIntensity = 0;
      m.bumpMap = null;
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

  pointerDown(clientX, clientY, pointerId = 0) {
    const hit = this.hit(clientX, clientY);
    if (!hit) return false;
    this.held = true;
    this.keyboard = false;
    this.pointer.active = true;
    this.pointerContacts.set(pointerId, {
      pressStart: this.body.time,
      startY: clientY,
      currentY: clientY,
      pointerPoint: hit.ref,
      lastHitWorld: hit.world.clone(),
      dragTangent: [0, 0, 0],
      pointerNormal: hit.normal,
      targetNormal: hit.normal,
      haloEmbedding: hit.embedding,
      world: hit.world.clone(),
    });
    this.updateStrongestHalo();
    this.onState("pressing");
    return true;
  }

  pointerMove(clientX, clientY, pointerId = 0) {
    if (!this.held || this.keyboard) return;
    const contact = this.pointerContacts.get(pointerId);
    if (!contact) return;
    contact.currentY = clientY;
    const hit = this.hit(clientX, clientY);
    if (hit) {
      if (contact.lastHitWorld) {
        const dx = hit.world.x - contact.lastHitWorld.x;
        const dy = hit.world.y - contact.lastHitWorld.y;
        const dz = hit.world.z - contact.lastHitWorld.z;
        const n = contact.pointerNormal;
        const dot = dx * n[0] + dy * n[1] + dz * n[2];
        const tx = Math.max(-0.5, Math.min(0.5, (dx - dot * n[0]) * 6));
        const ty = Math.max(-0.5, Math.min(0.5, (dy - dot * n[1]) * 6));
        const tz = Math.max(-0.5, Math.min(0.5, (dz - dot * n[2]) * 6));
        contact.dragTangent = [
          contact.dragTangent[0] * 0.45 + tx * 0.55,
          contact.dragTangent[1] * 0.45 + ty * 0.55,
          contact.dragTangent[2] * 0.45 + tz * 0.55,
        ];
      }
      contact.lastHitWorld = hit.world.clone();
      contact.world = hit.world.clone();
      contact.pointerPoint = hit.ref;
      contact.targetNormal = hit.normal;
      contact.haloEmbedding = hit.embedding;
      this.updateStrongestHalo();
    }
  }

  beginStandardPress() {
    this.held = true;
    this.keyboard = true;
    this.pointer.active = true;
    this.pressStart = this.body.time;
    this.haloEmbedding = this.visibleProbe;
    this.pointerContacts.clear();
    this.onState("pressing");
  }

  pointerUp(pointerId = null) {
    if (pointerId === null || this.keyboard) {
      this.pointerContacts.clear();
      this.keyboard = false;
    } else {
      this.pointerContacts.delete(pointerId);
    }
    this.held = this.keyboard || this.pointerContacts.size > 0;
    this.pointer.active = this.held;
    this.pointer.pressure = 0;
    this.body.setContacts([]);
    if (!this.held) {
      this.halo.visible = false;
      this.haloEmbedding = null;
      this.onState("released");
    } else {
      this.updateStrongestHalo();
    }
  }

  getBeadContactInfo() {
    if (!this.held || !this.body.contact) return null;
    return {
      active: true,
      world: this.body.contact.point,
      normal: this.body.contact.normal,
      intensity: this.body.contact.intensity,
      tangent: this.body.contact.tangent,
    };
  }

  updateStrongestHalo() {
    const contacts = [...this.pointerContacts.values()];
    const strongest = contacts.sort((a, b) => b.currentY - b.startY)[0];
    if (!strongest) return;
    this.haloEmbedding = strongest.haloEmbedding;
    this.moveHalo(strongest.world, strongest.pointerNormal);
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
    this.updateFoodDetails();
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
          } else if (this.pointerContacts.size > 0) {
            const contacts = [];
            for (const contact of this.pointerContacts.values()) {
              const blend = 1 - Math.exp(-FIXED_DT / 0.12);
              const n = contact.pointerNormal.map((v, i) => v + (contact.targetNormal[i] - v) * blend);
              const length = Math.hypot(...n) || 1;
              contact.pointerNormal = n.map((v) => v / length);
              const contactAge = this.body.time - contact.pressStart;
              contacts.push({
                point: contact.pointerPoint,
                normal: contact.pointerNormal,
                tangent: contact.dragTangent,
                intensity: pressureAt(contactAge, (contact.currentY - contact.startY) / 220),
                sustain: sustainedPressureAt(contactAge),
              });
              contact.dragTangent = contact.dragTangent.map((v) => v * 0.92);
            }
            this.body.setContacts(contacts);
          }
        }
        this.body.step();
        if (this.crispyShell && this.body.contacts.length > 0) {
          for (const contact of this.body.contacts) {
            const res = this.crispyShell.applyContact(
              contact.point,
              contact.normal,
              contact.intensity,
              FIXED_DT,
              contact.tangent
            );
            crackedCountThisFrame += res.newlyCrackedCount;
            if (res.microCreaked) microCreakedThisFrame = true;
            this.onMergedChange?.(res.mergedRatio);
          }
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

    const intensity = this.body.contacts.reduce((sum, contact) => Math.min(1, sum + contact.intensity * 0.7), 0);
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
    if (this.foodDetails) {
      this.foodDetails.traverse((object) => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material?.dispose();
        }
      });
    }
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
