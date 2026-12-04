// Second layer of the simulation: the crispy shell.
//
// The shell owns everything that must never roll back:
//   * a per-vertex damage field that only ever grows,
//   * irreversible rupture (a hole that stays open),
//   * the crumbs that break off, and
//   * the monotonic phase machine intact -> rupturing -> crumbled -> kneading -> merged.
//
// The module is deliberately free of three.js so it can be verified with node.

export const PHASES = ["intact", "rupturing", "crumbled", "kneading", "merged"];

/** Pressure ramp of a held press, shared by the renderer and the verification script. */
export function pressureAt(elapsed) {
  const t = clamp(elapsed / 0.85, 0, 1);
  return (1 - (1 - t) ** 2) * 0.88;
}

/** Sustained-kneading factor of a held press. */
export function sustainAt(elapsed) {
  const t = clamp((elapsed - 1) / 5, 0, 1);
  return t * t * (3 - 2 * t);
}

export const SHELL_TUNING = {
  damageRate: 3.2,
  damageRadiusFactor: 0.45,
  damageCutoff: 0.02,
  damageCap: 1.5,
  propagateBoost: 0.38,
  propagateRadiusFactor: 1.75,
  fatigueStart: 2.0,
  fatigueRamp: 5.0,
  fatigueRate: 0.45,
  kneadWorkTarget: 12,
  crumbledFraction: 0.05,
  kneadingProgress: 0.35,
  mergedFraction: 0.6,
  absorbBase: 0.5,
  absorbPressure: 1.2,
  absorbFloor: 0.15,
  pullSpeed: 1.5,
  crumbLimit: 260,
  gravity: 6.5,
  floorY: 0,
  maxEvents: 12,
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function computeNormals(rest, indices) {
  const normals = new Float32Array(rest.length);
  for (let triangle = 0; triangle < indices.length; triangle += 3) {
    const a = indices[triangle] * 3;
    const b = indices[triangle + 1] * 3;
    const c = indices[triangle + 2] * 3;
    const abx = rest[b] - rest[a];
    const aby = rest[b + 1] - rest[a + 1];
    const abz = rest[b + 2] - rest[a + 2];
    const acx = rest[c] - rest[a];
    const acy = rest[c + 1] - rest[a + 1];
    const acz = rest[c + 2] - rest[a + 2];
    const nx = aby * acz - abz * acy;
    const ny = abz * acx - abx * acz;
    const nz = abx * acy - aby * acx;
    for (const vertex of [a, b, c]) {
      normals[vertex] += nx;
      normals[vertex + 1] += ny;
      normals[vertex + 2] += nz;
    }
  }
  for (let vertex = 0; vertex < normals.length; vertex += 3) {
    const length = Math.hypot(normals[vertex], normals[vertex + 1], normals[vertex + 2]) || 1;
    normals[vertex] /= length;
    normals[vertex + 1] /= length;
    normals[vertex + 2] /= length;
  }
  return normals;
}

export function buildNeighbors(indices, vertexCount) {
  const sets = Array.from({ length: vertexCount }, () => new Set());
  for (let triangle = 0; triangle < indices.length; triangle += 3) {
    const [a, b, c] = [indices[triangle], indices[triangle + 1], indices[triangle + 2]];
    sets[a].add(b).add(c);
    sets[b].add(a).add(c);
    sets[c].add(a).add(b);
  }
  return sets.map((set) => Int32Array.from(set));
}

export function buildNearby(rest, vertexCount, radius) {
  const cell = radius;
  const buckets = new Map();
  const key = (x, y, z) => `${Math.floor(x / cell)},${Math.floor(y / cell)},${Math.floor(z / cell)}`;
  for (let vertex = 0; vertex < vertexCount; vertex += 1) {
    const id = key(rest[vertex * 3], rest[vertex * 3 + 1], rest[vertex * 3 + 2]);
    const bucket = buckets.get(id);
    if (bucket) {
      bucket.push(vertex);
    } else {
      buckets.set(id, [vertex]);
    }
  }
  const nearby = new Array(vertexCount);
  for (let vertex = 0; vertex < vertexCount; vertex += 1) {
    const x = rest[vertex * 3];
    const y = rest[vertex * 3 + 1];
    const z = rest[vertex * 3 + 2];
    const found = [];
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    const cz = Math.floor(z / cell);
    for (let dx = -1; dx <= 1; dx += 1) {
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dz = -1; dz <= 1; dz += 1) {
          const bucket = buckets.get(`${cx + dx},${cy + dy},${cz + dz}`);
          if (!bucket) continue;
          for (const other of bucket) {
            const distance = Math.hypot(rest[other * 3] - x, rest[other * 3 + 1] - y, rest[other * 3 + 2] - z);
            if (distance <= radius) {
              found.push(other);
            }
          }
        }
      }
    }
    nearby[vertex] = Int32Array.from(found);
  }
  return nearby;
}

export class ShellModel {
  constructor({ cage, surface, thickness = 0.08, tuning = {}, seed = 20261129 }) {
    this.cage = cage;
    this.surface = surface;
    this.thickness = thickness;
    this.tuning = { ...SHELL_TUNING, ...tuning };
    this.vertexCount = surface.rest.length / 3;
    this.restNormals = computeNormals(surface.rest, surface.indices);
    this.neighbors = buildNeighbors(surface.indices, this.vertexCount);
    this.nearby = buildNearby(surface.rest, this.vertexCount, 0.3);
    this.seed = seed;
    this.minRadius = Math.min(...cage.radii);

    this.damage = new Float32Array(this.vertexCount);
    this.ruptured = new Uint8Array(this.vertexCount);
    this.open = new Float32Array(this.vertexCount);
    this.mix = new Float32Array(this.vertexCount);
    this.noise = new Float32Array(this.vertexCount);

    const rand = mulberry32(seed ^ 0x9e3779b9);
    for (let vertex = 0; vertex < this.vertexCount; vertex += 1) {
      this.noise[vertex] = 0.55 + 0.45 * rand();
    }
    this.reset();
  }

  reset() {
    this.damage.fill(0);
    this.ruptured.fill(0);
    this.open.fill(0);
    this.mix.fill(0);
    this.rand = mulberry32(this.seed);
    this.rupturedCount = 0;
    this.damageVersion = 0;
    this.ruptureVersion = 0;
    this.crumbs = [];
    this.crumbMassTotal = 0;
    this.crumbMassAbsorbed = 0;
    this.pressureWork = 0;
    this.kneadProgress = 0;
    this.absorbedFraction = 0;
    this.phaseIndex = 0;
    this.events = [];
    this.stepCount = 0;
    this.footprint = { x: 0, z: 0, radius: 1 };
  }

  get phase() {
    return PHASES[this.phaseIndex];
  }

  get rupturedFraction() {
    return this.rupturedCount / this.vertexCount;
  }

  get shellIntegrity() {
    return 1 - this.rupturedFraction;
  }

  get crumbCount() {
    return this.crumbs.length;
  }

  damageRadius(pressure, sustain = 0) {
    return this.minRadius
      * this.tuning.damageRadiusFactor
      * (0.72 + 0.5 * Math.sqrt(clamp(pressure, 0, 1)))
      * (1 + 0.2 * clamp(sustain, 0, 1));
  }

  drainEvents() {
    const events = this.events;
    this.events = [];
    return events;
  }

  /**
   * @param {number} dt fixed timestep
   * @param {{contact: {point: number[], normal: number[]}|null, pressure: number, sustain?: number, positions: Float64Array}} frame
   */
  step(dt, { contact, pressure, sustain = 0, positions }) {
    const tuning = this.tuning;
    this.stepCount += 1;
    const pressing = Boolean(contact) && pressure > 0.02;
    let radius = 0;

    if (pressing) {
      this.pressureWork += pressure * dt;
      radius = this.damageRadius(pressure, sustain);
      this.applyLocalDamage(contact.point, radius, pressure, dt);
      const fatigue = clamp((this.pressureWork - tuning.fatigueStart) / tuning.fatigueRamp, 0, 1) * pressure;
      if (fatigue > 0) {
        this.applyFatigue(fatigue, dt);
      }
    }

    this.collectRuptures(contact && pressing ? contact.point : null, radius);

    if (this.stepCount % 8 === 0) {
      this.updateFootprint(positions);
    }
    this.stepCrumbs(dt, { pressing, pressure, positions });
    this.updateProgress();
  }

  applyLocalDamage(point, radius, pressure, dt) {
    const { rest } = this.surface;
    const cutoff = this.tuning.damageCutoff;
    const reach = radius * Math.sqrt(-Math.log(cutoff) / 2.2);
    const reachSquared = reach * reach;
    const rate = this.tuning.damageRate * pressure * dt;
    let changed = false;
    for (let vertex = 0; vertex < this.vertexCount; vertex += 1) {
      const dx = rest[vertex * 3] - point[0];
      const dy = rest[vertex * 3 + 1] - point[1];
      const dz = rest[vertex * 3 + 2] - point[2];
      const distanceSquared = dx * dx + dy * dy + dz * dz;
      if (distanceSquared > reachSquared) continue;
      const influence = Math.exp(-2.2 * distanceSquared / (radius * radius));
      if (influence <= cutoff) continue;
      const next = Math.min(this.tuning.damageCap, this.damage[vertex] + rate * influence);
      if (next > this.damage[vertex]) {
        this.damage[vertex] = next;
        changed = true;
      }
    }
    if (changed) this.damageVersion += 1;
  }

  applyFatigue(fatigue, dt) {
    const increment = this.tuning.fatigueRate * fatigue * dt;
    let changed = false;
    for (let vertex = 0; vertex < this.vertexCount; vertex += 1) {
      if (this.ruptured[vertex]) continue;
      const next = Math.min(this.tuning.damageCap, this.damage[vertex] + increment * this.noise[vertex]);
      if (next > this.damage[vertex]) {
        this.damage[vertex] = next;
        changed = true;
      }
    }
    if (changed) this.damageVersion += 1;
  }

  collectRuptures(contactPoint, radius) {
    // Crack propagation can push a neighbour over the threshold after the
    // scan has already passed it, so keep scanning until nothing new breaks.
    let ruptured = 0;
    for (let pass = 0; pass < 6; pass += 1) {
      let found = 0;
      for (let vertex = 0; vertex < this.vertexCount; vertex += 1) {
        if (this.ruptured[vertex] || this.damage[vertex] < 1) continue;
        this.ruptureVertex(vertex, contactPoint, radius);
        found += 1;
      }
      ruptured += found;
      if (found === 0) break;
    }
    if (ruptured > 0) {
      this.ruptureVersion += 1;
    }
  }

  ruptureVertex(vertex, contactPoint, radius) {
    const { rest } = this.surface;
    this.ruptured[vertex] = 1;
    this.rupturedCount += 1;
    this.markOpen(vertex);

    const normal = [this.restNormals[vertex * 3], this.restNormals[vertex * 3 + 1], this.restNormals[vertex * 3 + 2]];
    const position = [rest[vertex * 3], rest[vertex * 3 + 1], rest[vertex * 3 + 2]];
    this.spawnCrumbs(vertex, position, normal);

    if (contactPoint && radius > 0) {
      const reach = radius * this.tuning.propagateRadiusFactor;
      for (const neighbor of this.neighbors[vertex]) {
        if (this.ruptured[neighbor]) continue;
        const distance = Math.hypot(
          rest[neighbor * 3] - contactPoint[0],
          rest[neighbor * 3 + 1] - contactPoint[1],
          rest[neighbor * 3 + 2] - contactPoint[2]
        );
        if (distance > reach) continue;
        const next = Math.min(this.tuning.damageCap, this.damage[neighbor] + this.tuning.propagateBoost);
        if (next > this.damage[neighbor]) {
          this.damage[neighbor] = next;
          this.damageVersion += 1;
        }
      }
    }

    if (this.events.length < this.tuning.maxEvents) {
      this.events.push({ type: "rupture", vertex, position, normal, intensity: 1 });
    }
  }

  markOpen(vertex) {
    this.open[vertex] = 1;
    for (const neighbor of this.neighbors[vertex]) {
      this.open[neighbor] = 1;
    }
  }

  spawnCrumbs(vertex, position, normal) {
    const tuning = this.tuning;
    const count = this.rand() > 0.55 ? 2 : 1;
    for (let index = 0; index < count; index += 1) {
      const mass = 0.6 + this.rand() * 0.8;
      this.crumbMassTotal += mass;
      if (this.crumbs.length >= tuning.crumbLimit) {
        // No room for another loose crumb: it is pressed into the dough at once.
        this.absorbMass(vertex, mass);
        continue;
      }
      const speed = 0.9 + this.rand() * 1.9;
      const tangent = [this.rand() * 2 - 1, this.rand() * 2 - 1, this.rand() * 2 - 1];
      this.crumbs.push({
        source: vertex,
        mass,
        state: "air",
        absorb: 0,
        size: 0.028 + this.rand() * 0.04,
        position: [
          position[0] + normal[0] * this.thickness,
          position[1] + normal[1] * this.thickness,
          position[2] + normal[2] * this.thickness,
        ],
        velocity: [
          normal[0] * speed + tangent[0] * 0.7,
          normal[1] * speed + tangent[1] * 0.7 + 0.6,
          normal[2] * speed + tangent[2] * 0.7,
        ],
        rotation: [this.rand() * 6.28, this.rand() * 6.28, this.rand() * 6.28],
        spin: [this.rand() * 8 - 4, this.rand() * 8 - 4, this.rand() * 8 - 4],
        tint: Math.floor(this.rand() * 3),
      });
    }
  }

  absorbMass(vertex, mass) {
    this.crumbMassAbsorbed += mass;
    const spread = 0.34 * mass;
    for (const target of this.nearby[vertex]) {
      this.mix[target] = Math.min(1, this.mix[target] + spread);
    }
    if (this.events.length < this.tuning.maxEvents) {
      this.events.push({ type: "absorb", vertex, intensity: Math.min(1, mass) });
    }
  }

  updateFootprint(positions) {
    let x = 0;
    let z = 0;
    const count = positions.length / 3;
    for (let vertex = 0; vertex < count; vertex += 1) {
      x += positions[vertex * 3];
      z += positions[vertex * 3 + 2];
    }
    x /= count;
    z /= count;
    let radius = 0;
    for (let vertex = 0; vertex < count; vertex += 1) {
      radius = Math.max(radius, Math.hypot(positions[vertex * 3] - x, positions[vertex * 3 + 2] - z));
    }
    this.footprint = { x, z, radius: Math.max(radius, 0.2) };
  }

  embeddedVertex(vertex, positions, out) {
    const { surface, cage } = this;
    for (let axis = 0; axis < 3; axis += 1) {
      let displacement = 0;
      for (let index = surface.offsets[vertex]; index < surface.offsets[vertex + 1]; index += 1) {
        const particle = surface.nodes[index] * 3 + axis;
        displacement += surface.weights[index] * (positions[particle] - cage.rest[particle]);
      }
      out[axis] = surface.rest[vertex * 3 + axis] + displacement;
    }
    return out;
  }

  stepCrumbs(dt, { pressing, pressure, positions }) {
    if (this.crumbs.length === 0) return;
    const tuning = this.tuning;
    const work = clamp(this.pressureWork / tuning.kneadWorkTarget, 0, 1);
    const boost = 0.35 + 0.65 * work;
    const absorbRate = pressing
      ? tuning.absorbFloor * work + (tuning.absorbBase + tuning.absorbPressure * pressure) * boost
      : 0;
    const { x: centerX, z: centerZ, radius } = this.footprint;
    const target = [0, 0, 0];

    for (let index = this.crumbs.length - 1; index >= 0; index -= 1) {
      const crumb = this.crumbs[index];
      if (crumb.state === "air") {
        crumb.velocity[1] -= tuning.gravity * dt;
        for (let axis = 0; axis < 3; axis += 1) {
          crumb.position[axis] += crumb.velocity[axis] * dt;
          crumb.rotation[axis] += crumb.spin[axis] * dt;
        }
        const floor = tuning.floorY + crumb.size * 0.6;
        if (crumb.position[1] < floor) {
          crumb.position[1] = floor;
          crumb.velocity[1] = Math.abs(crumb.velocity[1]) * 0.26;
          crumb.velocity[0] *= 0.62;
          crumb.velocity[2] *= 0.62;
          crumb.spin = [crumb.spin[0] * 0.5, crumb.spin[1] * 0.5, crumb.spin[2] * 0.5];
          if (Math.abs(crumb.velocity[1]) < 0.25) {
            crumb.velocity[1] = 0;
            crumb.state = "rest";
          }
        }
        continue;
      }

      if (crumb.state === "rest") {
        if (!pressing) continue;
        const dx = centerX - crumb.position[0];
        const dz = centerZ - crumb.position[2];
        const distance = Math.hypot(dx, dz);
        if (distance < radius * 0.92) {
          crumb.state = "stuck";
          continue;
        }
        const speed = tuning.pullSpeed * (0.5 + 0.5 * pressure);
        const step = Math.min(distance, speed * dt);
        crumb.position[0] += (dx / distance) * step;
        crumb.position[2] += (dz / distance) * step;
        crumb.rotation[1] += dt * 3;
        continue;
      }

      // stuck: ride on the dough surface and slowly get pressed into it
      this.embeddedVertex(crumb.source, positions, target);
      const lift = crumb.size * 0.55 * (1 - crumb.absorb);
      const goal = [
        target[0] + this.restNormals[crumb.source * 3] * lift,
        target[1] + this.restNormals[crumb.source * 3 + 1] * lift,
        target[2] + this.restNormals[crumb.source * 3 + 2] * lift,
      ];
      const blend = 1 - Math.exp(-9 * dt);
      for (let axis = 0; axis < 3; axis += 1) {
        crumb.position[axis] += (goal[axis] - crumb.position[axis]) * blend;
      }
      crumb.absorb = Math.min(1, crumb.absorb + absorbRate * dt);
      if (crumb.absorb >= 1) {
        this.absorbMass(crumb.source, crumb.mass);
        this.crumbs.splice(index, 1);
      }
    }
  }

  updateProgress() {
    const tuning = this.tuning;
    // The denominator is a fixed capacity (not the amount spawned so far) so
    // that the progress can never shrink when new crumbs break off.
    const capacity = this.vertexCount * 1.4;
    const absorbed = clamp(this.crumbMassAbsorbed / capacity, 0, 1);
    const work = clamp(this.pressureWork / tuning.kneadWorkTarget, 0, 1);
    this.absorbedFraction = absorbed;
    this.kneadProgress = clamp(0.55 * absorbed + 0.45 * work, 0, 1);

    const ruptured = this.rupturedFraction;
    if (this.phaseIndex < 1 && this.rupturedCount > 0) this.phaseIndex = 1;
    if (this.phaseIndex < 2 && ruptured >= tuning.crumbledFraction) this.phaseIndex = 2;
    if (this.phaseIndex < 3 && ruptured >= tuning.crumbledFraction && this.kneadProgress >= tuning.kneadingProgress) {
      this.phaseIndex = 3;
    }
    if (
      this.phaseIndex < 4
      && this.crumbs.length === 0
      && absorbed >= 0.9
      && ruptured >= tuning.mergedFraction
      && this.kneadProgress >= 0.98
    ) {
      this.phaseIndex = 4;
    }
  }
}
