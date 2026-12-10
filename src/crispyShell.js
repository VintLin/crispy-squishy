import * as THREE from "three";

const CELL_COUNT = 84;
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
  constructor(surface, shellHex, doughHex) {
    this.surface = surface;
    this.shellColor = new THREE.Color(shellHex);
    this.doughColor = new THREE.Color(doughHex);
    this.fractureColor = this.shellColor.clone().lerp(new THREE.Color("#fff9ee"), 0.44);

    this.group = new THREE.Group();
    this.cells = [];
    this.vertToCell = new Int16Array(surface.rest.length / 3).fill(-1);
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

    // 1. Farthest-point sampling for well-distributed organic Voronoi seeds
    const seeds = [];
    const minDist2 = new Float32Array(vertCount).fill(Infinity);
    let nextSeed = Math.floor(rand() * vertCount);

    for (let s = 0; s < CELL_COUNT; s += 1) {
      const sx = rest[nextSeed * 3];
      const sy = rest[nextSeed * 3 + 1];
      const sz = rest[nextSeed * 3 + 2];
      seeds.push([sx, sy, sz]);

      let farthest = 0;
      let farthestDist = -1;
      for (let v = 0; v < vertCount; v += 1) {
        const dx = rest[v * 3] - sx;
        const dy = rest[v * 3 + 1] - sy;
        const dz = rest[v * 3 + 2] - sz;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < minDist2[v]) minDist2[v] = d2;
        const jittered = minDist2[v] * (0.88 + 0.24 * rand());
        if (jittered > farthestDist) {
          farthestDist = jittered;
          farthest = v;
        }
      }
      nextSeed = farthest;
    }

    // 2. Assign each triangle to its nearest seed in rest space
    const cellTris = Array.from({ length: CELL_COUNT }, () => []);
    for (let t = 0; t < triCount; t += 1) {
      const a = indices[t * 3];
      const b = indices[t * 3 + 1];
      const c = indices[t * 3 + 2];
      const cx = (rest[a * 3] + rest[b * 3] + rest[c * 3]) / 3;
      const cy = (rest[a * 3 + 1] + rest[b * 3 + 1] + rest[c * 3 + 1]) / 3;
      const cz = (rest[a * 3 + 2] + rest[b * 3 + 2] + rest[c * 3 + 2]) / 3;

      let best = 0;
      let bestD2 = Infinity;
      for (let s = 0; s < CELL_COUNT; s += 1) {
        const dx = cx - seeds[s][0];
        const dy = cy - seeds[s][1];
        const dz = cz - seeds[s][2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < bestD2) {
          bestD2 = d2;
          best = s;
        }
      }
      cellTris[best].push(a, b, c);
    }

    // 2b. Smooth 2-cell boundary chains so fracture edges are crisp straight polygons instead of grid zig-zags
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
        for (const [u, v] of [[tris[i], tris[i + 1]], [tris[i + 1], tris[i + 2]], [tris[i + 2], tris[i]]]) {
          if (!eSet.has(`${v},${u}`)) {
            addBAdj(u, v);
            addBAdj(v, u);
          }
        }
      }
    }
    // Store per-vertex smoothing stencil (applied to live positions so boundaries stay 100% watertight!)
    this.smoothNeighbors = new Array(vertCount).fill(null);
    for (const [v, neigh] of boundaryAdj) {
      if (vertCells[v].size === 2 && neigh.size === 2) {
        this.smoothNeighbors[v] = [...neigh];
      }
    }

    // 3. Build extruded 3D prism geometry (top cap + crisp fracture side walls)
    const outPositions = [];
    const outColors = [];
    const outIndices = [];

    const shadeColor = new THREE.Color();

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

      // Uniform glossy glaze color when intact so seams are invisible until cracked
      shadeColor.copy(this.shellColor);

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
        outColors.push(shadeColor.r, shadeColor.g, shadeColor.b);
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

      // Side walls along boundary edges for real 3D fracture thickness
      const wallStart = outPositions.length / 3;
      const wallBindings = [];
      for (const [u, v] of boundaryEdges) {
        const base = outPositions.length / 3;
        // 4 vertices: u_top, v_top, v_bot, u_bot
        const pairs = [
          [u, 1],
          [v, 1],
          [v, 0],
          [u, 0],
        ];
        for (const [orig, isTop] of pairs) {
          outPositions.push(rest[orig * 3], rest[orig * 3 + 1], rest[orig * 3 + 2]);
          const wc = isTop ? this.fractureColor : this.fractureColor;
          outColors.push(wc.r * (isTop ? 1.0 : 0.88), wc.g * (isTop ? 1.0 : 0.88), wc.b * (isTop ? 1.0 : 0.88));
          wallBindings.push(orig, isTop);
        }
        // Outward-facing CCW triangles
        outIndices.push(base, base + 3, base + 2, base, base + 2, base + 1);
      }

      // Random deterministic tilt axis (will be projected orthogonal to cell normal)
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
        maxTilt: (0.18 + rand() * 0.22) * (rand() > 0.5 ? 1 : -1),
        damage: 0,
        embed: 0,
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
      roughness: 0.26,
      metalness: 0,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
      side: THREE.FrontSide,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.group.add(this.mesh);
  }

  buildCrumbs() {
    this.crumbCount = 48;
    this.crumbPos = new Float32Array(this.crumbCount * 3);
    this.crumbVel = new Float32Array(this.crumbCount * 3);
    this.crumbLife = new Float32Array(this.crumbCount);
    this.crumbCursor = 0;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.crumbPos, 3));
    const mat = new THREE.PointsMaterial({
      color: this.fractureColor,
      size: 0.065,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.crumbs = new THREE.Points(geo, mat);
    this.crumbs.frustumCulled = false;
    this.group.add(this.crumbs);
  }

  spawnCrumbs(origin, normal, count = 4) {
    for (let k = 0; k < count; k += 1) {
      const idx = this.crumbCursor;
      this.crumbCursor = (this.crumbCursor + 1) % this.crumbCount;
      this.crumbPos[idx * 3] = origin[0] + (Math.random() - 0.5) * 0.1;
      this.crumbPos[idx * 3 + 1] = origin[1] + 0.04;
      this.crumbPos[idx * 3 + 2] = origin[2] + (Math.random() - 0.5) * 0.1;

      this.crumbVel[idx * 3] = normal[0] * 0.8 + (Math.random() - 0.5) * 1.6;
      this.crumbVel[idx * 3 + 1] = Math.abs(normal[1]) * 1.2 + 0.7 + Math.random() * 0.8;
      this.crumbVel[idx * 3 + 2] = normal[2] * 0.8 + (Math.random() - 0.5) * 1.6;
      this.crumbLife[idx] = 0.55 + Math.random() * 0.25;
    }
  }

  applyContact(contactPoint, contactNormal, intensity, dt) {
    if (!contactPoint || intensity < 0.08) return { newlyCracked: false, crackedRatio: this.crackedRatio() };

    const radius = 0.78;
    let newlyCracked = false;

    for (const cell of this.cells) {
      if (cell.embed >= 1) continue;
      const dx = cell.restCenter[0] - contactPoint[0];
      const dy = cell.restCenter[1] - contactPoint[1];
      const dz = cell.restCenter[2] - contactPoint[2];
      const d = Math.hypot(dx, dy, dz);
      if (d > radius) continue;

      const falloff = 1 - d / radius;
      if (cell.damage === 0) {
        if (falloff * intensity > 0.16) {
          cell.damage = Math.min(1, 0.42 + 0.48 * falloff);
          newlyCracked = true;
          this.spawnCrumbs(cell.restCenter, contactNormal, 3);
        }
      } else {
        cell.damage = Math.min(1, cell.damage + dt * 1.6 * falloff * (0.4 + intensity));
        if (cell.damage >= 0.45) {
          cell.embed = Math.min(1, cell.embed + dt * 0.52 * falloff * (0.35 + intensity));
        }
      }
    }

    return { newlyCracked, crackedRatio: this.crackedRatio() };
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
      cell.damage = 0;
      cell.embed = 0;
    }
    this.doughMix.fill(0);
    this.crumbLife.fill(0);
    for (let i = 0; i < this.crumbCount; i += 1) {
      this.crumbPos[i * 3 + 1] = -10;
    }
    this.crumbs.geometry.getAttribute("position").needsUpdate = true;
  }

  update(innerPositions, innerNormals, innerColors, dt = 1 / 60) {
    const out = this.geometry.getAttribute("position").array;

    for (const cell of this.cells) {
      const { topStart, topBindings, wallStart, wallBindings, damage, embed } = cell;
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
        // Fully kneaded into the dough — collapse cleanly inside surface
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

      const shrink = damage > 0 ? 0.11 * damage + 0.62 * embed : 0;
      const keep = 1 - shrink;
      const tiltAngle = damage > 0 ? damage * (1 - embed) * cell.maxTilt : 0;
      const topH =
        damage > 0
          ? SHELL_THICKNESS * (1 - 0.88 * embed) + 0.016 * damage * (1 - embed) - 0.022 * embed
          : SHELL_THICKNESS;
      const botH = damage > 0 ? SHELL_EMBED_BASE - 0.024 * embed : SHELL_EMBED_BASE;

      // Orthogonalize tilt axis against live cell normal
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
        const pair = this.smoothNeighbors[orig];
        const j = orig * 3;
        if (!pair) return [innerPositions[j], innerPositions[j + 1], innerPositions[j + 2]];
        const a = pair[0] * 3;
        const b = pair[1] * 3;
        return [
          innerPositions[j] * 0.4 + (innerPositions[a] + innerPositions[b]) * 0.3,
          innerPositions[j + 1] * 0.4 + (innerPositions[a + 1] + innerPositions[b + 1]) * 0.3,
          innerPositions[j + 2] * 0.4 + (innerPositions[a + 2] + innerPositions[b + 2]) * 0.3,
        ];
      };

      const placeVertex = (orig, isTop, outIdx) => {
        const j = orig * 3;
        const [px, py, pz] = getPos(orig);
        const nx = innerNormals[j];
        const ny = innerNormals[j + 1];
        const nz = innerNormals[j + 2];
        const h = isTop ? topH : botH;

        if (damage === 0) {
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
        out[outIdx] = cx + rx + nx * h;
        out[outIdx + 1] = cy + ry + ny * h;
        out[outIdx + 2] = cz + rz + nz * h;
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

    // Update inner dough vertex colors to show kneaded-in shell flecks
    if (innerColors) {
      const vCount = this.surface.rest.length / 3;
      const sr = this.shellColor.r;
      const sg = this.shellColor.g;
      const sb = this.shellColor.b;
      const dr = this.doughColor.r;
      const dg = this.doughColor.g;
      const db = this.doughColor.b;

      for (let v = 0; v < vCount; v += 1) {
        const cellIdx = this.vertToCell[v];
        const targetMix = cellIdx >= 0 ? this.cells[cellIdx].embed : 0;
        if (targetMix > this.doughMix[v]) {
          this.doughMix[v] = targetMix;
        }
        const m = this.doughMix[v];
        // Speckled blend: some vertices pick up stronger shell flecks when kneaded
        const speckle = m * (0.28 + 0.52 * this.speckleNoise[v]);
        innerColors[v * 3] = dr + (sr - dr) * speckle;
        innerColors[v * 3 + 1] = dg + (sg - dg) * speckle;
        innerColors[v * 3 + 2] = db + (sb - db) * speckle;
      }
    }

    // Update flying crumb particles
    let anyCrumb = false;
    for (let i = 0; i < this.crumbCount; i += 1) {
      if (this.crumbLife[i] > 0) {
        anyCrumb = true;
        this.crumbLife[i] -= dt;
        if (this.crumbLife[i] <= 0) {
          this.crumbPos[i * 3 + 1] = -10;
        } else {
          this.crumbVel[i * 3 + 1] -= 5.8 * dt;
          this.crumbPos[i * 3] += this.crumbVel[i * 3] * dt;
          this.crumbPos[i * 3 + 1] = Math.max(0.03, this.crumbPos[i * 3 + 1] + this.crumbVel[i * 3 + 1] * dt);
          this.crumbPos[i * 3 + 2] += this.crumbVel[i * 3 + 2] * dt;
        }
      }
    }
    if (anyCrumb) {
      this.crumbs.geometry.getAttribute("position").needsUpdate = true;
    }
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    this.crumbs.geometry.dispose();
    this.crumbs.material.dispose();
  }
}
