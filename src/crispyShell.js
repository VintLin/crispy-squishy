import * as THREE from "three";

const CELL_COUNT = 64;
const SHELL_THICKNESS = 0.034;
const SHELL_EMBED_BASE = -0.003;

function seededRandom(seedStart) {
  let seed = seedStart >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function rotateAroundAxis(vx, vy, vz, ax, ay, az, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const dot = vx * ax + vy * ay + vz * az;
  const cx = ay * vz - az * vy;
  const cy = az * vx - ax * vz;
  const cz = ax * vy - ay * vx;
  return [
    vx * c + cx * s + ax * dot * (1 - c),
    vy * c + cy * s + ay * dot * (1 - c),
    vz * c + cz * s + az * dot * (1 - c),
  ];
}

function createWaxMicroTextures() {
  // Subtle hand-poured wax/glaze organic texture (eliminates flat CG plastic sheen)
  const size = 256;
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");
  const bImg = bCtx.createImageData(size, size);

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d");
  const rImg = rCtx.createImageData(size, size);

  // Smooth multi-frequency sinusoidal value noise (tileable!)
  for (let y = 0; y < size; y += 1) {
    const ty = (y / size) * Math.PI * 2;
    for (let x = 0; x < size; x += 1) {
      const tx = (x / size) * Math.PI * 2;
      const wave1 = Math.sin(tx * 3 + Math.cos(ty * 2)) * Math.cos(ty * 3 - Math.sin(tx * 2));
      const wave2 = Math.sin(tx * 7 - ty * 5) * 0.5 + Math.cos(tx * 5 + ty * 9) * 0.5;
      const micro = Math.sin(tx * 19 + ty * 23) * Math.cos(tx * 29 - ty * 17);
      const val = 0.5 + wave1 * 0.22 + wave2 * 0.14 + micro * 0.08;
      const bv = Math.max(0, Math.min(255, Math.round(val * 255)));
      // Roughness varies gently between ~0.18 and ~0.34 for hand-dipped wax glaze feel
      const rv = Math.max(42, Math.min(92, Math.round(54 + (1 - val) * 34)));
      const idx = (y * size + x) * 4;
      bImg.data[idx] = bv;
      bImg.data[idx + 1] = bv;
      bImg.data[idx + 2] = bv;
      bImg.data[idx + 3] = 255;

      rImg.data[idx] = rv;
      rImg.data[idx + 1] = rv;
      rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  // Higher-frequency chalky frosted grain for broken fracture side walls
  const frostCanvas = document.createElement("canvas");
  frostCanvas.width = 128;
  frostCanvas.height = 128;
  const fCtx = frostCanvas.getContext("2d");
  const fImg = fCtx.createImageData(128, 128);
  const rand = seededRandom(5519);
  for (let i = 0; i < fImg.data.length; i += 4) {
    const v = Math.round(90 + rand() * 145);
    fImg.data[i] = v;
    fImg.data[i + 1] = v;
    fImg.data[i + 2] = v;
    fImg.data[i + 3] = 255;
  }
  fCtx.putImageData(fImg, 0, 0);
  const frostBump = new THREE.CanvasTexture(frostCanvas);
  frostBump.wrapS = THREE.RepeatWrapping;
  frostBump.wrapT = THREE.RepeatWrapping;

  return { bumpMap, roughnessMap, frostBump };
}

export class CrispyShell {
  constructor(surface, shellHex, doughHex, fractureHex, envMap = null, colorAt = null) {
    this.surface = surface;
    this.envMap = envMap;
    this.shellColor = new THREE.Color(shellHex);
    this.doughColor = new THREE.Color(doughHex);
    this.fractureColor = fractureHex
      ? new THREE.Color(fractureHex)
      : this.shellColor.clone().lerp(new THREE.Color("#ffffff"), 0.58);
    // Stress-whitened glaze color right along incipient cracks
    this.whitenColor = this.shellColor.clone().lerp(new THREE.Color("#ffffff"), 0.62);
    this.creviceColor = this.doughColor.clone().multiplyScalar(0.82);

    this.baseVertColors = null;
    if (typeof colorAt === "function") {
      const vertCount = surface.rest.length / 3;
      this.baseVertColors = new Float32Array(vertCount * 3);
      const tmp = new THREE.Color();
      for (let v = 0; v < vertCount; v += 1) {
        const lx = surface.logical[v * 3];
        const ly = surface.logical[v * 3 + 1];
        const lz = surface.logical[v * 3 + 2];
        colorAt(lx, ly, lz, tmp);
        this.baseVertColors[v * 3] = tmp.r;
        this.baseVertColors[v * 3 + 1] = tmp.g;
        this.baseVertColors[v * 3 + 2] = tmp.b;
      }
    }

    this.textures = createWaxMicroTextures();
    this.group = new THREE.Group();
    this.cells = [];
    this.vertToCell = new Int16Array(surface.rest.length / 3).fill(-1);
    this.isBoundaryVert = new Uint8Array(surface.rest.length / 3);
    this.doughMix = new Float32Array(surface.rest.length / 3);
    this.speckleNoise = new Float32Array(surface.rest.length / 3);
    this.shellColorDirty = true;

    const rand = seededRandom(4207);
    for (let i = 0; i < this.speckleNoise.length; i += 1) {
      this.speckleNoise[i] = rand();
    }

    this.buildVoronoiShell();
    this.buildTableCrumbs();
    this.buildAdheredMicroCrumbs();
  }

  buildVoronoiShell() {
    const { rest, logical, indices } = this.surface;
    const vertCount = rest.length / 3;
    const triCount = indices.length / 3;
    const rand = seededRandom(1777);

    // 1. Multi-scale irregular seeds (sharper splinters mixed with larger outer flakes)
    const seeds = [];
    const seedBias = [];
    const seedAniso = [];
    const minDist2 = new Float32Array(vertCount).fill(Infinity);
    let nextSeed = Math.floor(rand() * vertCount);

    for (let s = 0; s < CELL_COUNT; s += 1) {
      const sx = rest[nextSeed * 3];
      const sy = rest[nextSeed * 3 + 1];
      const sz = rest[nextSeed * 3 + 2];
      seeds.push([sx, sy, sz]);
      const isLarge = s % 4 === 0;
      seedBias.push(isLarge ? 0.036 + rand() * 0.028 : -0.018 + rand() * 0.024);
      // Slight anisotropic stretch makes shards more angular & realistic than round pebbles
      seedAniso.push([0.82 + rand() * 0.38, 0.82 + rand() * 0.38, 0.82 + rand() * 0.38]);

      let farthest = 0;
      let farthestDist = -1;
      for (let v = 0; v < vertCount; v += 1) {
        const dx = rest[v * 3] - sx;
        const dy = rest[v * 3 + 1] - sy;
        const dz = rest[v * 3 + 2] - sz;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < minDist2[v]) minDist2[v] = d2;
        const jittered = minDist2[v] * (0.68 + 0.64 * rand());
        if (jittered > farthestDist) {
          farthestDist = jittered;
          farthest = v;
        }
      }
      nextSeed = farthest;
    }

    // 2. Assign each triangle to its nearest anisotropic weighted seed
    const cellTris = Array.from({ length: CELL_COUNT }, () => []);
    for (let t = 0; t < triCount; t += 1) {
      const a = indices[t * 3];
      const b = indices[t * 3 + 1];
      const c = indices[t * 3 + 2];
      const cx = (rest[a * 3] + rest[b * 3] + rest[c * 3]) / 3;
      const cy = (rest[a * 3 + 1] + rest[b * 3 + 1] + rest[c * 3 + 1]) / 3;
      const cz = (rest[a * 3 + 2] + rest[b * 3 + 2] + rest[c * 3 + 2]) / 3;

      let best = 0;
      let bestScore = Infinity;
      for (let s = 0; s < CELL_COUNT; s += 1) {
        const dx = (cx - seeds[s][0]) * seedAniso[s][0];
        const dy = (cy - seeds[s][1]) * seedAniso[s][1];
        const dz = (cz - seeds[s][2]) * seedAniso[s][2];
        const score = dx * dx + dy * dy + dz * dz - seedBias[s];
        if (score < bestScore) {
          bestScore = score;
          best = s;
        }
      }
      cellTris[best].push(a, b, c);
    }

    // 2b. Identify boundary chains for crisp fracture lines (blended only once stressed/cracked)
    const vertCells = Array.from({ length: vertCount }, () => new Set());
    for (let s = 0; s < CELL_COUNT; s += 1) {
      const tris = cellTris[s];
      for (let i = 0; i < tris.length; i += 1) {
        vertCells[tris[i]].add(s);
      }
    }
    const boundaryAdj = new Map();
    const addBAdj = (a, b) => {
      if (!boundaryAdj.has(a)) boundaryAdj.set(a, new Set());
      boundaryAdj.get(a).add(b);
    };
    for (let s = 0; s < CELL_COUNT; s += 1) {
      const tris = cellTris[s];
      const eSet = new Set();
      for (let i = 0; i < tris.length; i += 3) {
        eSet.add(`${tris[i]},${tris[i + 1]}`);
        eSet.add(`${tris[i + 1]},${tris[i + 2]}`);
        eSet.add(`${tris[i + 2]},${tris[i]}`);
      }
      for (let i = 0; i < tris.length; i += 3) {
        for (const [u, v] of [
          [tris[i], tris[i + 1]],
          [tris[i + 1], tris[i + 2]],
          [tris[i + 2], tris[i]],
        ]) {
          if (!eSet.has(`${v},${u}`)) {
            addBAdj(u, v);
            addBAdj(v, u);
            this.isBoundaryVert[u] = 1;
            this.isBoundaryVert[v] = 1;
          }
        }
      }
    }

    this.smoothNeighbors = new Array(vertCount).fill(null);
    for (const [v, neigh] of boundaryAdj) {
      if (neigh.size >= 2) {
        this.smoothNeighbors[v] = [...neigh];
      }
    }

    // 3. Build dual-material BufferGeometry: Group 0 = glossy hand-poured top glaze, Group 1 = matte frosted fracture walls
    const outPositions = [];
    const outColors = [];
    const outUvs = [];
    const topIndices = [];
    const wallIndices = [];

    const uvOf = (orig) => {
      const lx = logical[orig * 3];
      const ly = logical[orig * 3 + 1];
      const lz = logical[orig * 3 + 2];
      return [(Math.atan2(lz, lx) / (2 * Math.PI) + 0.5) * 3, ((ly + 1) / 2) * 3];
    };

    // Broken glaze keeps a tint of the original shell so cracks read as food texture.
    const wallTopColor = this.fractureColor.clone().lerp(this.shellColor, 0.88);
    const wallBotColor = this.fractureColor.clone().lerp(this.doughColor, 0.78).multiplyScalar(0.9);

    for (let s = 0; s < CELL_COUNT; s += 1) {
      const tris = cellTris[s];
      if (tris.length === 0) continue;

      const localMap = new Map();
      const origVerts = [];
      const edgeSet = new Set();
      const directedEdges = [];

      const getLocal = (orig) => {
        let idx = localMap.get(orig);
        if (idx === undefined) {
          idx = origVerts.length;
          localMap.set(orig, idx);
          origVerts.push(orig);
        }
        return idx;
      };

      for (let i = 0; i < tris.length; i += 3) {
        const a = tris[i];
        const b = tris[i + 1];
        const c = tris[i + 2];
        getLocal(a);
        getLocal(b);
        getLocal(c);
        edgeSet.add(`${a},${b}`);
        edgeSet.add(`${b},${c}`);
        edgeSet.add(`${c},${a}`);
        directedEdges.push([a, b], [b, c], [c, a]);
      }

      const boundaryEdges = [];
      const boundaryVertSet = new Set();
      for (const [u, v] of directedEdges) {
        if (!edgeSet.has(`${v},${u}`)) {
          boundaryEdges.push([u, v]);
          boundaryVertSet.add(u);
          boundaryVertSet.add(v);
        }
      }

      const topStart = outPositions.length / 3;
      const topBindings = [];
      const topIsEdge = [];
      let rcx = 0;
      let rcy = 0;
      let rcz = 0;

      for (const orig of origVerts) {
        const x = rest[orig * 3];
        const y = rest[orig * 3 + 1];
        const z = rest[orig * 3 + 2];
        rcx += x;
        rcy += y;
        rcz += z;
        outPositions.push(x, y, z);
        if (this.baseVertColors) {
          outColors.push(
            this.baseVertColors[orig * 3],
            this.baseVertColors[orig * 3 + 1],
            this.baseVertColors[orig * 3 + 2]
          );
        } else {
          outColors.push(this.shellColor.r, this.shellColor.g, this.shellColor.b);
        }
        const [uCoord, vCoord] = uvOf(orig);
        outUvs.push(uCoord, vCoord);
        topBindings.push(orig);
        topIsEdge.push(boundaryVertSet.has(orig) ? 1 : 0);
        this.vertToCell[orig] = this.cells.length;
      }
      rcx /= origVerts.length;
      rcy /= origVerts.length;
      rcz /= origVerts.length;

      for (let i = 0; i < tris.length; i += 3) {
        topIndices.push(
          topStart + localMap.get(tris[i]),
          topStart + localMap.get(tris[i + 1]),
          topStart + localMap.get(tris[i + 2])
        );
      }

      const wallStart = outPositions.length / 3;
      const wallBindings = [];
      for (const [u, v] of boundaryEdges) {
        const base = outPositions.length / 3;
        const pairs = [
          [u, 1, 0, 1],
          [v, 1, 1, 1],
          [v, 0, 1, 0],
          [u, 0, 0, 0],
        ];
        for (const [orig, isTop, wu, wv] of pairs) {
          outPositions.push(rest[orig * 3], rest[orig * 3 + 1], rest[orig * 3 + 2]);
          const wc = isTop ? wallTopColor : wallBotColor;
          outColors.push(wc.r, wc.g, wc.b);
          outUvs.push(wu * 2, wv * 0.5);
          wallBindings.push(orig, isTop);
        }
        wallIndices.push(base, base + 3, base + 2, base, base + 2, base + 1);
      }

      this.cells.push({
        restCenter: [rcx, rcy, rcz],
        topStart,
        topBindings,
        topIsEdge,
        boundaryVerts: [...boundaryVertSet],
        wallStart,
        wallBindings,
        buckleAxis: [1, 0, 0],
        hasBuckleAxis: false,
        buckleStrength: 0.18 + rand() * 0.11,
        hairline: 0,
        damage: 0,
        embed: 0,
        secondary: 0,
        liftDirection: [0, 1, 0],
        pressDirection: [0, 0, 0],
        tiltAmount: 0,
        slide: [0, 0, 0],
      });
    }

    const mergedIndices = [...topIndices, ...wallIndices];
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(outPositions), 3));
    this.geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(outColors), 3));
    this.geometry.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(outUvs), 2));
    this.geometry.setIndex(mergedIndices);
    this.geometry.addGroup(0, topIndices.length, 0);
    this.geometry.addGroup(topIndices.length, wallIndices.length, 1);
    this.geometry.computeVertexNormals();

    // Material 0: Glossy hand-poured wax/sugar glaze
    this.topMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.62,
      roughnessMap: this.textures.roughnessMap,
      bumpMap: this.textures.bumpMap,
      bumpScale: 0.009,
      metalness: 0,
      clearcoat: 0.12,
      clearcoatRoughness: 0.42,
      envMap: this.envMap,
      envMapIntensity: 0.38,
      side: THREE.FrontSide,
    });

    // Material 1: Chalky frosted matte broken cross-section wall
    this.wallMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.86,
      metalness: 0,
      bumpMap: this.textures.frostBump,
      bumpScale: 0.012,
      side: THREE.FrontSide,
    });

    this.mesh = new THREE.Mesh(this.geometry, [this.topMaterial, this.wallMaterial]);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;
    this.mesh.frustumCulled = false;
    this.group.add(this.mesh);
  }

  buildTableCrumbs() {
    this.crumbCount = 64;
    this.crumbData = Array.from({ length: this.crumbCount }, () => ({
      active: false,
      resting: false,
      pos: new THREE.Vector3(0, -10, 0),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      angVel: new THREE.Vector3(),
      scale: new THREE.Vector3(1, 1, 1),
    }));
    this.crumbCursor = 0;
    this.crumbDummy = new THREE.Object3D();

    const chipGeo = new THREE.CylinderGeometry(0.038, 0.032, 0.013, 5, 1);
    const chipMat = new THREE.MeshPhysicalMaterial({
      color: this.shellColor.clone().lerp(this.fractureColor, 0.22),
      roughness: 0.28,
      metalness: 0,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
      envMap: this.envMap,
      envMapIntensity: 0.55,
    });

    this.crumbs = new THREE.InstancedMesh(chipGeo, chipMat, this.crumbCount);
    this.crumbs.castShadow = true;
    this.crumbs.receiveShadow = false;
    this.crumbs.frustumCulled = false;

    this.crumbDummy.position.set(0, -10, 0);
    this.crumbDummy.scale.set(0, 0, 0);
    this.crumbDummy.updateMatrix();
    for (let i = 0; i < this.crumbCount; i += 1) {
      this.crumbs.setMatrixAt(i, this.crumbDummy.matrix);
    }
    this.crumbs.instanceMatrix.needsUpdate = true;
    this.group.add(this.crumbs);
  }

  buildAdheredMicroCrumbs() {
    // Fine sugar/wax crumbs that stick right inside cracked seams and the finger crater
    this.microCount = 120;
    this.microData = Array.from({ length: this.microCount }, () => ({
      active: false,
      origVert: 0,
      jitter: [0, 0, 0],
      rot: new THREE.Euler(),
      scale: new THREE.Vector3(1, 1, 1),
    }));
    this.microCursor = 0;
    this.microDummy = new THREE.Object3D();

    const geo = new THREE.DodecahedronGeometry(0.015, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: this.fractureColor,
      roughness: 0.85,
      metalness: 0,
    });
    this.microCrumbs = new THREE.InstancedMesh(geo, mat, this.microCount);
    this.microCrumbs.frustumCulled = false;

    this.microDummy.position.set(0, -10, 0);
    this.microDummy.scale.set(0, 0, 0);
    this.microDummy.updateMatrix();
    for (let i = 0; i < this.microCount; i += 1) {
      this.microCrumbs.setMatrixAt(i, this.microDummy.matrix);
    }
    this.microCrumbs.instanceMatrix.needsUpdate = true;
    this.group.add(this.microCrumbs);
  }

  spawnTableCrumbs(origin, normal, count = 3) {
    for (let k = 0; k < count; k += 1) {
      const idx = this.crumbCursor;
      this.crumbCursor = (this.crumbCursor + 1) % this.crumbCount;
      const chip = this.crumbData[idx];
      chip.active = true;
      chip.resting = false;
      chip.pos.set(
        origin[0] + (Math.random() - 0.5) * 0.14,
        origin[1] + 0.05 + Math.random() * 0.04,
        origin[2] + (Math.random() - 0.5) * 0.14
      );
      chip.vel.set(
        normal[0] * 1.05 + (Math.random() - 0.5) * 2.1,
        Math.abs(normal[1]) * 1.45 + 0.95 + Math.random() * 1.0,
        normal[2] * 1.05 + (Math.random() - 0.5) * 2.1
      );
      chip.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      chip.angVel.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14
      );
      const s = 0.55 + Math.random() * 0.85;
      chip.scale.set(s * (0.8 + Math.random() * 0.55), s, s * (0.8 + Math.random() * 0.55));
    }
  }

  spawnAdheredCrumbs(cell, count = 4) {
    if (!cell.boundaryVerts.length) return;
    for (let k = 0; k < count; k += 1) {
      const idx = this.microCursor;
      this.microCursor = (this.microCursor + 1) % this.microCount;
      const crumb = this.microData[idx];
      crumb.active = true;
      crumb.origVert = cell.boundaryVerts[Math.floor(Math.random() * cell.boundaryVerts.length)];
      crumb.jitter = [
        (Math.random() - 0.5) * 0.032,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.032,
      ];
      crumb.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const s = 0.65 + Math.random() * 0.95;
      crumb.scale.set(s * 1.2, s * 0.45, s * 0.95);
    }
  }

  applyContact(contactPoint, contactNormal, intensity, dt, tangent = [0, 0, 0]) {
    if (!contactPoint || intensity < 0.05) {
      return {
        newlyCrackedCount: 0,
        microCreaked: false,
        crackedRatio: this.crackedRatio(),
        mergedRatio: this.mergedRatio(),
      };
    }

    const radius = 0.5;
    let newlyCrackedCount = 0;
    let microCreaked = false;

    for (const cell of this.cells) {
      const dx = cell.restCenter[0] - contactPoint[0];
      const dy = cell.restCenter[1] - contactPoint[1];
      const dz = cell.restCenter[2] - contactPoint[2];
      const d = Math.hypot(dx, dy, dz);
      if (d > radius) continue;

      const falloff = 1 - d / radius;
      const pressure = falloff * intensity;

      if (cell.damage === 0) {
        if (pressure > 0.07) {
          const prevHairline = cell.hairline;
          cell.hairline = Math.min(1, cell.hairline + dt * 4.2 * pressure);
          if (prevHairline < 0.25 && cell.hairline >= 0.25) {
            microCreaked = true;
          }
          this.shellColorDirty = true;
        }
        if (pressure > 0.32 || cell.hairline >= 0.97) {
          cell.hairline = 1;
          cell.damage = Math.min(1, 0.24 + 0.34 * falloff);
          this.shellColorDirty = true;

          // Store the tangent direction from the fragment center toward the pressure point.
          // The pressure-facing edge sinks and the opposite edge lifts as one flat shard.
          const nx = contactNormal[0];
          const ny = contactNormal[1];
          const nz = contactNormal[2];
          const nd = dx * nx + dy * ny + dz * nz;
          let tx = dx - nd * nx;
          let ty = dy - nd * ny;
          let tz = dz - nd * nz;
          const tLen = Math.hypot(tx, ty, tz);
          if (tLen > 1e-3) {
            // Reverse the center-to-contact vector so positive localPress points toward the finger.
            tx = -tx / tLen;
            ty = -ty / tLen;
            tz = -tz / tLen;
          } else {
            tx = 1;
            ty = 0;
            tz = 0;
          }
          cell.pressDirection = [tx, ty, tz];
          cell.tiltAmount = Math.min(0.72, 0.24 + falloff * 0.38);
          cell.hasBuckleAxis = true;
          const liftLength = Math.hypot(contactNormal[0], contactNormal[1], contactNormal[2]) || 1;
          cell.liftDirection = [
            contactNormal[0] / liftLength,
            contactNormal[1] / liftLength,
            contactNormal[2] / liftLength,
          ];

          newlyCrackedCount += 1;
          this.spawnTableCrumbs(cell.restCenter, contactNormal, falloff > 0.55 ? 3 : 2);
          this.spawnAdheredCrumbs(cell, 4);
        }
      } else {
        cell.damage = Math.min(1, cell.damage + dt * 1.05 * falloff * (0.35 + intensity));
        if (cell.damage > 0.24 && pressure > 0.12) {
          cell.embed = Math.min(0.86, cell.embed + dt * 0.42 * falloff * pressure);
        }
        if (cell.damage > 0.62 && pressure > 0.62) {
          const previousSecondary = cell.secondary;
          cell.secondary = Math.min(1, cell.secondary + dt * 1.8 * falloff * (pressure - 0.5));
          if (previousSecondary < 0.32 && cell.secondary >= 0.32) {
            this.spawnTableCrumbs(cell.restCenter, contactNormal, 3);
            this.spawnAdheredCrumbs(cell, 2);
            newlyCrackedCount += 1;
          }
        }
        const dragSpeed = Math.hypot(tangent[0], tangent[1], tangent[2]);
        if (dragSpeed > 0.06) {
          const dragFactor = Math.min(1, dragSpeed * 1.8);
          const slipGain = dt * 0.28 * falloff * (1 - cell.embed * 0.6);
          cell.slide[0] = Math.max(-0.1, Math.min(0.1, cell.slide[0] + tangent[0] * slipGain));
          cell.slide[1] = Math.max(-0.06, Math.min(0.06, cell.slide[1] + tangent[1] * slipGain));
          cell.slide[2] = Math.max(-0.1, Math.min(0.1, cell.slide[2] + tangent[2] * slipGain));

          if (cell.damage >= 0.5) {
            cell.embed = Math.min(0.86, cell.embed + dt * 0.34 * falloff * dragFactor);
          }
        }
      }
    }

    return {
      newlyCrackedCount,
      microCreaked,
      crackedRatio: this.crackedRatio(),
      mergedRatio: this.mergedRatio(),
    };
  }

  crackedRatio() {
    let cracked = 0;
    for (const cell of this.cells) {
      if (cell.damage > 0) cracked += 1;
    }
    return this.cells.length ? cracked / this.cells.length : 0;
  }

  mergedRatio() {
    let sum = 0;
    for (const cell of this.cells) {
      sum += cell.embed;
    }
    return this.cells.length ? sum / this.cells.length : 0;
  }

  reset() {
    for (const cell of this.cells) {
      cell.hairline = 0;
      cell.damage = 0;
      cell.embed = 0;
      cell.secondary = 0;
      cell.pressDirection[0] = 0;
      cell.pressDirection[1] = 0;
      cell.pressDirection[2] = 0;
      cell.tiltAmount = 0;
      cell.liftDirection[0] = 0;
      cell.liftDirection[1] = 1;
      cell.liftDirection[2] = 0;
      cell.hasBuckleAxis = false;
      cell.slide[0] = 0;
      cell.slide[1] = 0;
      cell.slide[2] = 0;
    }
    this.doughMix.fill(0);
    this.shellColorDirty = true;

    this.crumbDummy.position.set(0, -10, 0);
    this.crumbDummy.scale.set(0, 0, 0);
    this.crumbDummy.updateMatrix();
    for (let i = 0; i < this.crumbCount; i += 1) {
      this.crumbData[i].active = false;
      this.crumbData[i].resting = false;
      this.crumbs.setMatrixAt(i, this.crumbDummy.matrix);
    }
    this.crumbs.instanceMatrix.needsUpdate = true;

    this.microDummy.position.set(0, -10, 0);
    this.microDummy.scale.set(0, 0, 0);
    this.microDummy.updateMatrix();
    for (let i = 0; i < this.microCount; i += 1) {
      this.microData[i].active = false;
      this.microCrumbs.setMatrixAt(i, this.microDummy.matrix);
    }
    this.microCrumbs.instanceMatrix.needsUpdate = true;
  }

  update(innerPositions, innerNormals, innerColors, dt = 1 / 60) {
    const out = this.geometry.getAttribute("position").array;
    const shellColors = this.shellColorDirty ? this.geometry.getAttribute("color").array : null;

    for (const cell of this.cells) {
      const { topStart, topBindings, topIsEdge, wallStart, wallBindings, hairline, damage, embed, slide } = cell;
      const count = topBindings.length;

      let cx = 0;
      let cy = 0;
      let cz = 0;
      let ncx = 0;
      let ncy = 0;
      let ncz = 0;

      for (let i = 0; i < count; i += 1) {
        const orig = topBindings[i] * 3;
        cx += innerPositions[orig];
        cy += innerPositions[orig + 1];
        cz += innerPositions[orig + 2];
        ncx += innerNormals[orig];
        ncy += innerNormals[orig + 1];
        ncz += innerNormals[orig + 2];
      }
      cx /= count;
      cy /= count;
      cz /= count;
      const nLen = Math.hypot(ncx, ncy, ncz) || 1;
      ncx /= nLen;
      ncy /= nLen;
      ncz /= nLen;

      // Stress whitening along crack boundaries
      if (shellColors) {
        const edgeWhite = Math.min(1, 0.08 + hairline * 0.42 + damage * 0.24);
        const bodyWhite = damage * 0.08;
        if (this.baseVertColors) {
          for (let i = 0; i < count; i += 1) {
            const w = topIsEdge[i] ? edgeWhite : bodyWhite;
            const orig = topBindings[i] * 3;
            const sr = this.baseVertColors[orig];
            const sg = this.baseVertColors[orig + 1];
            const sb = this.baseVertColors[orig + 2];
            const o = (topStart + i) * 3;
            const mix = w * 0.62;
            const grain = (this.speckleNoise[orig / 3] - 0.5) * 0.035 * (1 - w);
            shellColors[o] = Math.max(0, Math.min(1, sr + grain + (1 - sr) * mix));
            shellColors[o + 1] = Math.max(0, Math.min(1, sg + grain + (1 - sg) * mix));
            shellColors[o + 2] = Math.max(0, Math.min(1, sb + grain + (1 - sb) * mix));
          }
        } else {
          const sr = this.shellColor.r;
          const sg = this.shellColor.g;
          const sb = this.shellColor.b;
          const wr = this.whitenColor.r;
          const wg = this.whitenColor.g;
          const wb = this.whitenColor.b;
          for (let i = 0; i < count; i += 1) {
            const w = topIsEdge[i] ? edgeWhite : bodyWhite;
            const o = (topStart + i) * 3;
            shellColors[o] = sr + (wr - sr) * w;
            shellColors[o + 1] = sg + (wg - sg) * w;
            shellColors[o + 2] = sb + (wb - sb) * w;
          }
        }
      }

      const intact = damage === 0 && hairline === 0;
      const smoothBlend = damage > 0 ? 1 : hairline * 0.5;
      const shrink =
        damage > 0
          ? 0.055 * damage + 0.16 * embed
          : hairline > 0
            ? 0.024 * hairline
            : 0;
      const keep = 1 - shrink;
      const tiltAmount = damage > 0
        ? cell.tiltAmount * damage * Math.max(0, 1 - embed / 0.86) * (1 - cell.secondary * 0.35)
        : 0;
      const topH =
        damage > 0
          ? SHELL_THICKNESS * (1 - 0.78 * embed) + 0.009 * damage * (1 - embed)
          : SHELL_THICKNESS + 0.002 * hairline;
      const botH = damage > 0 ? SHELL_EMBED_BASE - 0.01 * embed : SHELL_EMBED_BASE;

      const [ax, ay, az] = cell.buckleAxis;

      const getPos = (orig) => {
        const j = orig * 3;
        const ox = innerPositions[j];
        const oy = innerPositions[j + 1];
        const oz = innerPositions[j + 2];
        if (smoothBlend <= 0) return [ox, oy, oz];
        const pair = this.smoothNeighbors[orig];
        if (!pair) return [ox, oy, oz];
        let ax = 0;
        let ay = 0;
        let az = 0;
        for (const neighbor of pair) {
          const ni = neighbor * 3;
          ax += innerPositions[ni];
          ay += innerPositions[ni + 1];
          az += innerPositions[ni + 2];
        }
        const neighborWeight = 0.76 / pair.length;
        const sx = ox * 0.24 + ax * neighborWeight;
        const sy = oy * 0.24 + ay * neighborWeight;
        const sz = oz * 0.24 + az * neighborWeight;
        return [
          ox + (sx - ox) * smoothBlend,
          oy + (sy - oy) * smoothBlend,
          oz + (sz - oz) * smoothBlend,
        ];
      };

      const placeVertex = (orig, isTop, outIdx) => {
        const j = orig * 3;
        const [px, py, pz] = getPos(orig);
        const nx = innerNormals[j];
        const ny = innerNormals[j + 1];
        const nz = innerNormals[j + 2];
        const h = isTop ? topH : botH;

        if (intact) {
          out[outIdx] = px + nx * h;
          out[outIdx + 1] = py + ny * h;
          out[outIdx + 2] = pz + nz * h;
          return;
        }

        const edgeRelax = 1;
        const edgeKeep = keep;
        let rx = (px - cx) * edgeKeep;
        let ry = (py - cy) * edgeKeep;
        let rz = (pz - cz) * edgeKeep;
        const localPress =
          (px - cx) * cell.pressDirection[0] +
          (py - cy) * cell.pressDirection[1] +
          (pz - cz) * cell.pressDirection[2];
        // Positive localPress points toward the finger, so it moves down into the filling.
        const tiltOffset = -localPress * tiltAmount;
        out[outIdx] = cx + rx + slide[0] * (1 - embed) + nx * (h + tiltOffset);
        out[outIdx + 1] = cy + ry + slide[1] * (1 - embed) + ny * (h + tiltOffset);
        out[outIdx + 2] = cz + rz + slide[2] * (1 - embed) + nz * (h + tiltOffset);
      };

      for (let i = 0; i < count; i += 1) {
        placeVertex(topBindings[i], 1, (topStart + i) * 3);
      }
      const wallVertCount = wallBindings.length / 2;
      for (let i = 0; i < wallVertCount; i += 1) {
        placeVertex(wallBindings[i * 2], wallBindings[i * 2 + 1], (wallStart + i) * 3);
      }
    }

    this.geometry.getAttribute("position").needsUpdate = true;
    if (this.shellColorDirty) {
      this.geometry.getAttribute("color").needsUpdate = true;
      this.shellColorDirty = false;
    }
    this.geometry.computeVertexNormals();

    // Update inner dough colors with crevice AO + colorful speckles
    if (innerColors) {
      const vCount = this.surface.rest.length / 3;
      const sr = this.shellColor.r;
      const sg = this.shellColor.g;
      const sb = this.shellColor.b;
      const dr = this.doughColor.r;
      const dg = this.doughColor.g;
      const db = this.doughColor.b;
      const cr = this.creviceColor.r;
      const cg = this.creviceColor.g;
      const cb = this.creviceColor.b;

      for (let v = 0; v < vCount; v += 1) {
        const cellIdx = this.vertToCell[v];
        const cell = cellIdx >= 0 ? this.cells[cellIdx] : null;
        const targetMix = cell ? cell.embed : 0;
        if (targetMix > this.doughMix[v]) {
          this.doughMix[v] = targetMix;
        }
        const m = this.doughMix[v];

        const ao =
          cell && cell.damage > 0 && cell.embed < 0.75 && this.isBoundaryVert[v]
            ? 0.52 * cell.damage * (1 - cell.embed)
            : 0;

        let r = dr + (cr - dr) * ao;
        let g = dg + (cg - dg) * ao;
        let b = db + (cb - db) * ao;

        if (m > 0.01) {
          const n = this.speckleNoise[v];
          const fleck = n > 0.62 ? m * 0.85 : m * 0.24;
          r += (sr - r) * fleck;
          g += (sg - g) * fleck;
          b += (sb - b) * fleck;
        }

        innerColors[v * 3] = r;
        innerColors[v * 3 + 1] = g;
        innerColors[v * 3 + 2] = b;
      }
    }

    // Update surface-adhered micro-crumbs inside cracked seams
    let anyMicro = false;
    for (let i = 0; i < this.microCount; i += 1) {
      const crumb = this.microData[i];
      if (!crumb.active) continue;
      anyMicro = true;
      const j = crumb.origVert * 3;
      this.microDummy.position.set(
        innerPositions[j] + innerNormals[j] * 0.011 + crumb.jitter[0],
        innerPositions[j + 1] + innerNormals[j + 1] * 0.011 + crumb.jitter[1],
        innerPositions[j + 2] + innerNormals[j + 2] * 0.011 + crumb.jitter[2]
      );
      this.microDummy.rotation.copy(crumb.rot);
      this.microDummy.scale.copy(crumb.scale);
      this.microDummy.updateMatrix();
      this.microCrumbs.setMatrixAt(i, this.microDummy.matrix);
    }
    if (anyMicro) {
      this.microCrumbs.instanceMatrix.needsUpdate = true;
    }

    // Update 3D tumbling tabletop chips
    let anyCrumbMoved = false;
    for (let i = 0; i < this.crumbCount; i += 1) {
      const chip = this.crumbData[i];
      if (!chip.active || chip.resting) continue;
      anyCrumbMoved = true;

      chip.vel.y -= 7.2 * dt;
      chip.pos.addScaledVector(chip.vel, dt);
      chip.rot.x += chip.angVel.x * dt;
      chip.rot.y += chip.angVel.y * dt;
      chip.rot.z += chip.angVel.z * dt;

      if (chip.pos.y <= 0.022) {
        chip.pos.y = 0.022;
        if (Math.abs(chip.vel.y) > 0.45) {
          chip.vel.y = -chip.vel.y * 0.32;
          chip.vel.x *= 0.58;
          chip.vel.z *= 0.58;
          chip.angVel.multiplyScalar(0.5);
        } else {
          chip.vel.set(0, 0, 0);
          chip.angVel.set(0, 0, 0);
          chip.rot.x = 0;
          chip.rot.z = 0;
          chip.resting = true;
        }
      }

      this.crumbDummy.position.copy(chip.pos);
      this.crumbDummy.rotation.copy(chip.rot);
      this.crumbDummy.scale.copy(chip.scale);
      this.crumbDummy.updateMatrix();
      this.crumbs.setMatrixAt(i, this.crumbDummy.matrix);
    }
    if (anyCrumbMoved) {
      this.crumbs.instanceMatrix.needsUpdate = true;
    }
  }

  dispose() {
    this.geometry.dispose();
    this.topMaterial.dispose();
    this.wallMaterial.dispose();
    this.textures.bumpMap.dispose();
    this.textures.roughnessMap.dispose();
    this.textures.frostBump.dispose();
    this.crumbs.geometry.dispose();
    this.crumbs.material.dispose();
    this.microCrumbs.geometry.dispose();
    this.microCrumbs.material.dispose();
  }
}
