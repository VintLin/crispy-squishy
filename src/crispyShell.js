import * as THREE from "three";

const CELL_COUNT = 112;
const SHELL_THICKNESS = 0.052;
const SHELL_EMBED_BASE = -0.006;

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

export class CrispyShell {
  constructor(surface, shellHex, doughHex, fractureHex) {
    this.surface = surface;
    this.shellColor = new THREE.Color(shellHex);
    this.doughColor = new THREE.Color(doughHex);
    this.fractureColor = fractureHex
      ? new THREE.Color(fractureHex)
      : this.shellColor.clone().lerp(new THREE.Color("#ffffff"), 0.56);
    // Warm/harmonious crevice shadow tint (never muddy gray)
    this.creviceColor = this.doughColor.clone().multiplyScalar(0.84);

    this.group = new THREE.Group();
    this.cells = [];
    this.vertToCell = new Int16Array(surface.rest.length / 3).fill(-1);
    this.isBoundaryVert = new Uint8Array(surface.rest.length / 3);
    this.doughMix = new Float32Array(surface.rest.length / 3);
    this.speckleNoise = new Float32Array(surface.rest.length / 3);

    const rand = seededRandom(4207);
    for (let i = 0; i < this.speckleNoise.length; i += 1) {
      this.speckleNoise[i] = rand();
    }

    this.buildVoronoiShell();
    this.buildCrumbs();
  }

  buildVoronoiShell() {
    const { rest, indices } = this.surface;
    const vertCount = rest.length / 3;
    const triCount = indices.length / 3;
    const rand = seededRandom(1337);

    // 1. Multi-scale organic seeds (weighted Voronoi / power diagram)
    // Mixes larger glaze flakes with smaller crunchy chips for natural fracture patterns
    const seeds = [];
    const seedBias = [];
    const minDist2 = new Float32Array(vertCount).fill(Infinity);
    let nextSeed = Math.floor(rand() * vertCount);

    for (let s = 0; s < CELL_COUNT; s += 1) {
      const sx = rest[nextSeed * 3];
      const sy = rest[nextSeed * 3 + 1];
      const sz = rest[nextSeed * 3 + 2];
      seeds.push([sx, sy, sz]);
      // Organic scale variation: ~35% larger flakes, ~65% medium-to-small chips
      const isLarge = s % 3 === 0;
      seedBias.push(isLarge ? 0.032 + rand() * 0.025 : -0.015 + rand() * 0.025);

      let farthest = 0;
      let farthestDist = -1;
      for (let v = 0; v < vertCount; v += 1) {
        const dx = rest[v * 3] - sx;
        const dy = rest[v * 3 + 1] - sy;
        const dz = rest[v * 3 + 2] - sz;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < minDist2[v]) minDist2[v] = d2;
        const jittered = minDist2[v] * (0.72 + 0.56 * rand());
        if (jittered > farthestDist) {
          farthestDist = jittered;
          farthest = v;
        }
      }
      nextSeed = farthest;
    }

    // 2. Assign each triangle to its nearest weighted seed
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
        const dx = cx - seeds[s][0];
        const dy = cy - seeds[s][1];
        const dz = cz - seeds[s][2];
        const score = dx * dx + dy * dy + dz * dz - seedBias[s];
        if (score < bestScore) {
          bestScore = score;
          best = s;
        }
      }
      cellTris[best].push(a, b, c);
    }

    // 2b. Identify boundary chains for crisp polygonal fracture edges (only blended once cracked!)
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
      if (vertCells[v].size === 2 && neigh.size === 2) {
        this.smoothNeighbors[v] = [...neigh];
      }
    }

    // 3. Build extruded 3D prism geometry (top cap + crisp bright fracture side walls with bottom AO)
    const outPositions = [];
    const outColors = [];
    const outIndices = [];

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
      for (const [u, v] of directedEdges) {
        if (!edgeSet.has(`${v},${u}`)) {
          boundaryEdges.push([u, v]);
        }
      }

      const topStart = outPositions.length / 3;
      const topBindings = [];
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
        outColors.push(this.shellColor.r, this.shellColor.g, this.shellColor.b);
        topBindings.push(orig);
        this.vertToCell[orig] = this.cells.length;
      }
      rcx /= origVerts.length;
      rcy /= origVerts.length;
      rcz /= origVerts.length;

      for (let i = 0; i < tris.length; i += 3) {
        outIndices.push(
          topStart + localMap.get(tris[i]),
          topStart + localMap.get(tris[i + 1]),
          topStart + localMap.get(tris[i + 2])
        );
      }

      // Crisp bright fracture walls with subtle bottom crevice AO gradient
      const wallStart = outPositions.length / 3;
      const wallBindings = [];
      const wallTopColor = this.fractureColor;
      const wallBotColor = this.fractureColor.clone().lerp(this.shellColor, 0.32).multiplyScalar(0.84);

      for (const [u, v] of boundaryEdges) {
        const base = outPositions.length / 3;
        const pairs = [
          [u, 1],
          [v, 1],
          [v, 0],
          [u, 0],
        ];
        for (const [orig, isTop] of pairs) {
          outPositions.push(rest[orig * 3], rest[orig * 3 + 1], rest[orig * 3 + 2]);
          const wc = isTop ? wallTopColor : wallBotColor;
          outColors.push(wc.r, wc.g, wc.b);
          wallBindings.push(orig, isTop);
        }
        outIndices.push(base, base + 3, base + 2, base, base + 2, base + 1);
      }

      const ax = rand() * 2 - 1;
      const ay = rand() * 2 - 1;
      const az = rand() * 2 - 1;
      const aLen = Math.hypot(ax, ay, az) || 1;

      this.cells.push({
        restCenter: [rcx, rcy, rcz],
        topStart,
        topBindings,
        wallStart,
        wallBindings,
        tiltAxisSeed: [ax / aLen, ay / aLen, az / aLen],
        maxTilt: (0.16 + rand() * 0.24) * (rand() > 0.5 ? 1 : -1),
        hairline: 0,
        damage: 0,
        embed: 0,
        slide: [0, 0, 0],
      });
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(outPositions), 3));
    this.geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(outColors), 3));
    this.geometry.setIndex(outIndices);
    this.geometry.computeVertexNormals();

    this.material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.22,
      metalness: 0,
      clearcoat: 0.8,
      clearcoatRoughness: 0.14,
      side: THREE.FrontSide,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;
    this.mesh.frustumCulled = false;
    this.group.add(this.mesh);
  }

  buildCrumbs() {
    // Real 3D tumbling polygonal crispy chips via InstancedMesh
    this.crumbCount = 56;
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

    const chipGeo = new THREE.CylinderGeometry(0.042, 0.036, 0.014, 5, 1);
    const chipMat = new THREE.MeshPhysicalMaterial({
      color: this.shellColor.clone().lerp(this.fractureColor, 0.25),
      roughness: 0.28,
      metalness: 0,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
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

  spawnCrumbs(origin, normal, count = 3) {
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
        normal[0] * 1.1 + (Math.random() - 0.5) * 2.2,
        Math.abs(normal[1]) * 1.5 + 1.0 + Math.random() * 1.1,
        normal[2] * 1.1 + (Math.random() - 0.5) * 2.2
      );
      chip.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      chip.angVel.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14
      );
      const s = 0.65 + Math.random() * 0.9;
      chip.scale.set(s * (0.8 + Math.random() * 0.5), s, s * (0.8 + Math.random() * 0.5));
    }
  }

  applyContact(contactPoint, contactNormal, intensity, dt, tangent = [0, 0, 0]) {
    if (!contactPoint || intensity < 0.06) {
      return { newlyCrackedCount: 0, crackedRatio: this.crackedRatio(), mergedRatio: this.mergedRatio() };
    }

    const radius = 0.82;
    let newlyCrackedCount = 0;

    for (const cell of this.cells) {
      if (cell.embed >= 1) continue;
      const dx = cell.restCenter[0] - contactPoint[0];
      const dy = cell.restCenter[1] - contactPoint[1];
      const dz = cell.restCenter[2] - contactPoint[2];
      const d = Math.hypot(dx, dy, dz);
      if (d > radius) continue;

      const falloff = 1 - d / radius;
      const pressure = falloff * intensity;

      if (cell.damage === 0) {
        // Stage 1: hairline pre-crack appears on light press
        if (pressure > 0.08) {
          cell.hairline = Math.min(1, cell.hairline + dt * 4.5 * pressure);
        }
        // Stage 2: crisp rupture once threshold or hairline maturity is reached
        if (pressure > 0.22 || cell.hairline >= 0.85) {
          cell.hairline = 1;
          cell.damage = Math.min(1, 0.38 + 0.52 * falloff);
          newlyCrackedCount += 1;
          this.spawnCrumbs(cell.restCenter, contactNormal, falloff > 0.55 ? 3 : 2);
        }
      } else {
        cell.damage = Math.min(1, cell.damage + dt * 1.65 * falloff * (0.4 + intensity));
        // Subtle tangential slip along drag direction before flattening into dough
        const slipGain = dt * 0.35 * falloff * (1 - cell.embed);
        cell.slide[0] = Math.max(-0.14, Math.min(0.14, cell.slide[0] + tangent[0] * slipGain));
        cell.slide[1] = Math.max(-0.08, Math.min(0.08, cell.slide[1] + tangent[1] * slipGain));
        cell.slide[2] = Math.max(-0.14, Math.min(0.14, cell.slide[2] + tangent[2] * slipGain));

        if (cell.damage >= 0.45) {
          cell.embed = Math.min(1, cell.embed + dt * 0.54 * falloff * (0.35 + intensity));
        }
      }
    }

    return {
      newlyCrackedCount,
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
      cell.slide[0] = 0;
      cell.slide[1] = 0;
      cell.slide[2] = 0;
    }
    this.doughMix.fill(0);

    this.crumbDummy.position.set(0, -10, 0);
    this.crumbDummy.scale.set(0, 0, 0);
    this.crumbDummy.updateMatrix();
    for (let i = 0; i < this.crumbCount; i += 1) {
      this.crumbData[i].active = false;
      this.crumbData[i].resting = false;
      this.crumbs.setMatrixAt(i, this.crumbDummy.matrix);
    }
    this.crumbs.instanceMatrix.needsUpdate = true;
  }

  update(innerPositions, innerNormals, innerColors, dt = 1 / 60) {
    const out = this.geometry.getAttribute("position").array;

    for (const cell of this.cells) {
      const { topStart, topBindings, wallStart, wallBindings, hairline, damage, embed, slide } = cell;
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

      if (embed >= 0.99) {
        const hx = cx - ncx * 0.03;
        const hy = cy - ncy * 0.03;
        const hz = cz - ncz * 0.03;
        for (let i = 0; i < count; i += 1) {
          const o = (topStart + i) * 3;
          out[o] = hx;
          out[o + 1] = hy;
          out[o + 2] = hz;
        }
        const wallVertCount = wallBindings.length / 2;
        for (let i = 0; i < wallVertCount; i += 1) {
          const o = (wallStart + i) * 3;
          out[o] = hx;
          out[o + 1] = hy;
          out[o + 2] = hz;
        }
        continue;
      }

      const intact = damage === 0 && hairline === 0;
      const smoothBlend = damage > 0 ? Math.min(1, damage * 2.2) : hairline * 0.55;
      const shrink =
        damage > 0
          ? 0.095 * damage + 0.64 * embed
          : hairline > 0
            ? 0.026 * hairline
            : 0;
      const keep = 1 - shrink;
      const tiltAngle = damage > 0 ? damage * (1 - embed) * cell.maxTilt : 0;
      const topH =
        damage > 0
          ? SHELL_THICKNESS * (1 - 0.88 * embed) + 0.015 * damage * (1 - embed) - 0.022 * embed
          : SHELL_THICKNESS + 0.004 * hairline;
      const botH = damage > 0 ? SHELL_EMBED_BASE - 0.024 * embed : SHELL_EMBED_BASE;

      let ax = cell.tiltAxisSeed[0];
      let ay = cell.tiltAxisSeed[1];
      let az = cell.tiltAxisSeed[2];
      const dot = ax * ncx + ay * ncy + az * ncz;
      ax -= dot * ncx;
      ay -= dot * ncy;
      az -= dot * ncz;
      const aLen = Math.hypot(ax, ay, az) || 1;
      ax /= aLen;
      ay /= aLen;
      az /= aLen;

      const getPos = (orig) => {
        const j = orig * 3;
        const ox = innerPositions[j];
        const oy = innerPositions[j + 1];
        const oz = innerPositions[j + 2];
        if (smoothBlend <= 0) return [ox, oy, oz];
        const pair = this.smoothNeighbors[orig];
        if (!pair) return [ox, oy, oz];
        const a = pair[0] * 3;
        const b = pair[1] * 3;
        const sx = ox * 0.4 + (innerPositions[a] + innerPositions[b]) * 0.3;
        const sy = oy * 0.4 + (innerPositions[a + 1] + innerPositions[b + 1]) * 0.3;
        const sz = oz * 0.4 + (innerPositions[a + 2] + innerPositions[b + 2]) * 0.3;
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

        let rx = (px - cx) * keep;
        let ry = (py - cy) * keep;
        let rz = (pz - cz) * keep;
        if (Math.abs(tiltAngle) > 1e-4) {
          [rx, ry, rz] = rotateAroundAxis(rx, ry, rz, ax, ay, az, tiltAngle);
        }
        out[outIdx] = cx + rx + slide[0] * (1 - embed) + nx * h;
        out[outIdx + 1] = cy + ry + slide[1] * (1 - embed) + ny * h;
        out[outIdx + 2] = cz + rz + slide[2] * (1 - embed) + nz * h;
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
    this.geometry.computeVertexNormals();

    // Update clean, bright inner dough colors with harmonious crevice AO + crisp colorful speckles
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

        // Subtle crevice AO on exposed seam edges right next to cracked shards
        const ao =
          cell && cell.damage > 0 && cell.embed < 0.75 && this.isBoundaryVert[v]
            ? 0.48 * cell.damage * (1 - cell.embed)
            : 0;

        let r = dr + (cr - dr) * ao;
        let g = dg + (cg - dg) * ao;
        let b = db + (cb - db) * ao;

        // Crisp colorful shell flecks embedded into clean pastel dough (never muddy)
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

    // Update 3D tumbling shard crumbs with table bounce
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
    this.material.dispose();
    this.crumbs.geometry.dispose();
    this.crumbs.material.dispose();
  }
}
