import { generateCage, signedVolume } from "./squishyLabCage.js";

export const FIXED_DT = 1 / 120;

export const MATERIAL = {
  edgeCompliance: 0.000018,
  volumeCompliance: 0.000004,
  tetherCompliance: 0.00018,
  contactCompliance: 0.000018,
  compressibility: 0.18,
  dampingRate: 7.5,
  creepTau: 0.08,
  idleCreepTau: 9,
  memoryFraction: 0.92,
  plasticLimitFactor: 0.5,
  spreadGain: 0.42,
  spreadRate: 1.6,
  spreadLimitFactor: 0.3,
  floorY: 0.035,
  barrierFraction: 0.3,
  contactDepth: 0.58,
  sustainDepth: 0.55,
};

export class SquishyBody {
  constructor(shape) {
    this.cage = generateCage(shape);
    this.positions = this.cage.rest.slice();
    this.previous = this.positions.slice();
    this.velocity = new Float64Array(this.positions.length);
    this.memory = new Float64Array(this.positions.length);
    this.previousMemory = this.memory.slice();
    this.targets = this.positions.slice();
    this.edgeTargets = this.cage.lengths.slice();
    this.volumeTargets = this.cage.volumes.slice();
    this.edgeLambda = new Float64Array(this.edgeTargets.length);
    this.volumeLambda = new Float64Array(this.volumeTargets.length);
    this.gradient = new Float64Array(12);
    this.influence = new Float64Array(this.cage.inverseMass.length);
    this.spreadAmount = new Float64Array(this.cage.inverseMass.length);
    this.spreadDirection = new Float64Array(this.cage.inverseMass.length * 2);
    this.contact = null;
    this.time = 0;
    this.safetyBackoffs = 0;
    this.plasticWork = 0;
  }

  reset() {
    this.positions.set(this.cage.rest);
    this.previous.set(this.positions);
    this.velocity.fill(0);
    this.memory.fill(0);
    this.spreadAmount.fill(0);
    this.spreadDirection.fill(0);
    this.contact = null;
    this.time = 0;
    this.safetyBackoffs = 0;
    this.plasticWork = 0;
  }

  setContact(contact) {
    if (!contact) {
      this.contact = null;
      return;
    }
    const length = Math.hypot(...contact.normal);
    if (!Number.isFinite(length) || length < 0.5) {
      this.contact = null;
      return;
    }
    this.contact = {
      point: [...contact.point],
      normal: contact.normal.map((value) => value / length),
      intensity: Math.max(0, Math.min(1, contact.intensity)),
      sustain: Math.max(0, Math.min(1, contact.sustain ?? 0)),
    };
  }

  step() {
    const { rest, inverseMass, edges, tets, volumes } = this.cage;
    const positions = this.positions;
    const previous = this.previous;
    const damping = Math.exp(-MATERIAL.dampingRate * FIXED_DT);
    const creep = 1 - Math.exp(-FIXED_DT / MATERIAL.creepTau);
    const idleCreep = 1 - Math.exp(-FIXED_DT / MATERIAL.idleCreepTau);
    const contact = this.contact;

    previous.set(positions);
    this.previousMemory.set(this.memory);
    this.time += FIXED_DT;

    // Irreversible plasticity: the memory field chases the current deformation
    // and never decays, so a released squishy keeps its flattened shape. Its
    // magnitude is capped so endless kneading settles into a pancake instead of
    // collapsing without bound.
    const memoryRate = contact ? creep : idleCreep;
    const plasticLimit = Math.min(...this.cage.radii) * MATERIAL.plasticLimitFactor;
    let work = 0;
    for (let index = 0; index < positions.length; index += 3) {
      for (let axis = 0; axis < 3; axis += 1) {
        const goal = MATERIAL.memoryFraction * (positions[index + axis] - rest[index + axis]);
        const delta = (goal - this.memory[index + axis]) * memoryRate;
        this.memory[index + axis] += delta;
        work += Math.abs(delta);
      }
      const magnitude = Math.hypot(this.memory[index], this.memory[index + 1], this.memory[index + 2]);
      if (magnitude > plasticLimit) {
        const scale = plasticLimit / magnitude;
        this.memory[index] *= scale;
        this.memory[index + 1] *= scale;
        this.memory[index + 2] *= scale;
      }
    }

    if (contact) {
      // Pressed dough has to go somewhere: spread it sideways, away from the
      // contact point, so the body widens while it is flattened. The widening
      // is stored as a magnitude that can only grow, which keeps it bounded.
      const limit = Math.min(...this.cage.radii) * MATERIAL.spreadLimitFactor;
      const gain = MATERIAL.spreadGain * (1 + 0.6 * contact.sustain);
      const rate = 1 - Math.exp(-MATERIAL.spreadRate * FIXED_DT);
      for (let index = 0; index < inverseMass.length; index += 1) {
        if (!inverseMass[index]) continue;
        const particle = index * 3;
        const dx = rest[particle] - contact.point[0];
        const dz = rest[particle + 2] - contact.point[2];
        const distance = Math.hypot(dx, dz);
        if (distance < 1e-6) continue;
        const influence = this.influence[index];
        if (influence < 0.02) continue;
        const along = (positions[particle] - rest[particle]) * contact.normal[0]
          + (positions[particle + 1] - rest[particle + 1]) * contact.normal[1]
          + (positions[particle + 2] - rest[particle + 2]) * contact.normal[2];
        const goal = Math.min(limit, Math.max(0, -along) * gain * influence);
        this.spreadDirection[index * 2] = dx / distance;
        this.spreadDirection[index * 2 + 1] = dz / distance;
        if (goal > this.spreadAmount[index]) {
          this.spreadAmount[index] += (goal - this.spreadAmount[index]) * rate;
        }
      }
    }
    this.plasticWork += work;

    for (let index = 0; index < positions.length; index += 1) {
      this.targets[index] = rest[index] + this.memory[index];
      positions[index] += this.velocity[index] * damping * FIXED_DT;
    }
    for (let index = 0; index < inverseMass.length; index += 1) {
      const amount = this.spreadAmount[index];
      if (amount <= 0) continue;
      this.targets[index * 3] += this.spreadDirection[index * 2] * amount;
      this.targets[index * 3 + 2] += this.spreadDirection[index * 2 + 1] * amount;
    }

    for (let edge = 0; edge < this.edgeTargets.length; edge += 1) {
      const a = edges[edge * 2] * 3;
      const b = edges[edge * 2 + 1] * 3;
      const q = this.targets;
      this.edgeTargets[edge] = Math.hypot(q[a] - q[b], q[a + 1] - q[b + 1], q[a + 2] - q[b + 2]);
    }
    for (let tetra = 0; tetra < volumes.length; tetra += 1) {
      const index = tetra * 4;
      const volume = signedVolume(this.targets, tets[index], tets[index + 1], tets[index + 2], tets[index + 3]);
      this.volumeTargets[tetra] = Math.max(volumes[tetra] * 0.4, volumes[tetra] + (volume - volumes[tetra]) * MATERIAL.compressibility);
    }

    if (contact) {
      const radius = Math.min(...this.cage.radii) * (0.65 + 0.48 * Math.sqrt(contact.intensity)) * (1 + 0.22 * contact.sustain);
      for (let index = 0; index < inverseMass.length; index += 1) {
        const particle = index * 3;
        const dx = rest[particle] - contact.point[0];
        const dy = rest[particle + 1] - contact.point[1];
        const dz = rest[particle + 2] - contact.point[2];
        const distance = Math.hypot(dx, dy, dz);
        this.influence[index] = Math.exp(-2.5 * distance * distance / (radius * radius));
      }
    } else {
      this.influence.fill(0);
    }

    this.edgeLambda.fill(0);
    this.volumeLambda.fill(0);
    for (let iteration = 0; iteration < 6; iteration += 1) {
      this.solveEdges();
      this.solveVolumes(false);
      const alpha = MATERIAL.tetherCompliance / (FIXED_DT * FIXED_DT);
      const tether = 1 / (1 + alpha) / 6;

      for (let index = 0; index < inverseMass.length; index += 1) {
        const particle = index * 3;
        if (!inverseMass[index]) {
          positions[particle] = rest[particle];
          positions[particle + 1] = rest[particle + 1];
          positions[particle + 2] = rest[particle + 2];
          continue;
        }

        for (let axis = 0; axis < 3; axis += 1) {
          positions[particle + axis] += (this.targets[particle + axis] - positions[particle + axis]) * tether;
        }

        if (contact && this.influence[index] > 0.012) {
          const influence = this.influence[index];
          const depth = Math.min(this.cage.radii[1] * 0.72, Math.min(...this.cage.radii) * 1.5)
            * MATERIAL.contactDepth
            * contact.intensity
            * influence
            * (1 + MATERIAL.sustainDepth * contact.sustain);
          const along = (positions[particle] - rest[particle]) * contact.normal[0]
            + (positions[particle + 1] - rest[particle + 1]) * contact.normal[1]
            + (positions[particle + 2] - rest[particle + 2]) * contact.normal[2];
          const correction = Math.min(0, -depth - along) / (1 + MATERIAL.contactCompliance / (FIXED_DT * FIXED_DT * influence));
          for (let axis = 0; axis < 3; axis += 1) {
            positions[particle + axis] += contact.normal[axis] * correction;
          }
        }
        positions[particle + 1] = Math.max(MATERIAL.floorY, positions[particle + 1]);
      }
      this.solveVolumes(true);
    }

    let safe = true;
    for (let tetra = 0; tetra < volumes.length; tetra += 1) {
      const index = tetra * 4;
      if (signedVolume(positions, tets[index], tets[index + 1], tets[index + 2], tets[index + 3]) < volumes[tetra] * 0.17) {
        safe = false;
        break;
      }
    }
    for (let index = 0; index < positions.length; index += 1) {
      if (!Number.isFinite(positions[index]) || Math.abs(positions[index] - rest[index]) > 2.5) {
        safe = false;
        break;
      }
    }

    if (!safe) {
      positions.set(previous);
      this.velocity.fill(0);
      this.memory.set(this.previousMemory);
      this.safetyBackoffs += 1;
      return;
    }

    for (let index = 0; index < positions.length; index += 1) {
      this.velocity[index] = (positions[index] - previous[index]) / FIXED_DT;
    }
  }

  solveEdges() {
    const { edges, inverseMass } = this.cage;
    const alpha = MATERIAL.edgeCompliance / (FIXED_DT * FIXED_DT);
    for (let edge = 0; edge < this.edgeTargets.length; edge += 1) {
      const a = edges[edge * 2];
      const b = edges[edge * 2 + 1];
      const first = a * 3;
      const second = b * 3;
      const weight = inverseMass[a] + inverseMass[b];
      if (!weight) {
        continue;
      }
      const dx = this.positions[first] - this.positions[second];
      const dy = this.positions[first + 1] - this.positions[second + 1];
      const dz = this.positions[first + 2] - this.positions[second + 2];
      const length = Math.hypot(dx, dy, dz);
      if (length < 1e-8) {
        continue;
      }
      const deltaLambda = (-(length - this.edgeTargets[edge]) - alpha * this.edgeLambda[edge]) / (weight + alpha);
      this.edgeLambda[edge] += deltaLambda;
      const scale = deltaLambda / length;
      this.positions[first] += dx * scale * inverseMass[a];
      this.positions[first + 1] += dy * scale * inverseMass[a];
      this.positions[first + 2] += dz * scale * inverseMass[a];
      this.positions[second] -= dx * scale * inverseMass[b];
      this.positions[second + 1] -= dy * scale * inverseMass[b];
      this.positions[second + 2] -= dz * scale * inverseMass[b];
    }
  }

  solveVolumes(barrier) {
    const { tets, volumes, inverseMass } = this.cage;
    const alpha = barrier ? 0 : MATERIAL.volumeCompliance / (FIXED_DT * FIXED_DT);
    for (let tetra = 0; tetra < volumes.length; tetra += 1) {
      const index = tetra * 4;
      const a = tets[index];
      const b = tets[index + 1];
      const c = tets[index + 2];
      const d = tets[index + 3];
      const volume = signedVolume(this.positions, a, b, c, d);
      const target = barrier ? volumes[tetra] * MATERIAL.barrierFraction : this.volumeTargets[tetra];
      if (barrier && volume >= target) {
        continue;
      }

      const pa = a * 3;
      const pb = b * 3;
      const pc = c * 3;
      const pd = d * 3;
      const bx = this.positions[pb] - this.positions[pa];
      const by = this.positions[pb + 1] - this.positions[pa + 1];
      const bz = this.positions[pb + 2] - this.positions[pa + 2];
      const cx = this.positions[pc] - this.positions[pa];
      const cy = this.positions[pc + 1] - this.positions[pa + 1];
      const cz = this.positions[pc + 2] - this.positions[pa + 2];
      const dx = this.positions[pd] - this.positions[pa];
      const dy = this.positions[pd + 1] - this.positions[pa + 1];
      const dz = this.positions[pd + 2] - this.positions[pa + 2];
      const scale = 1 / (6 * volumes[tetra]);
      const g = this.gradient;
      g[3] = (cy * dz - cz * dy) * scale;
      g[4] = (cz * dx - cx * dz) * scale;
      g[5] = (cx * dy - cy * dx) * scale;
      g[6] = (dy * bz - dz * by) * scale;
      g[7] = (dz * bx - dx * bz) * scale;
      g[8] = (dx * by - dy * bx) * scale;
      g[9] = (by * cz - bz * cy) * scale;
      g[10] = (bz * cx - bx * cz) * scale;
      g[11] = (bx * cy - by * cx) * scale;
      for (let axis = 0; axis < 3; axis += 1) {
        g[axis] = -g[3 + axis] - g[6 + axis] - g[9 + axis];
      }

      let denominator = alpha;
      for (let vertex = 0; vertex < 4; vertex += 1) {
        const mass = inverseMass[tets[index + vertex]];
        denominator += mass * (g[vertex * 3] ** 2 + g[vertex * 3 + 1] ** 2 + g[vertex * 3 + 2] ** 2);
      }
      if (denominator < 1e-12) {
        continue;
      }
      const lambda = barrier ? 0 : this.volumeLambda[tetra];
      const deltaLambda = (-(volume - target) / volumes[tetra] - alpha * lambda) / denominator;
      if (!barrier) {
        this.volumeLambda[tetra] += deltaLambda;
      }
      for (let vertex = 0; vertex < 4; vertex += 1) {
        const mass = inverseMass[tets[index + vertex]];
        const position = tets[index + vertex] * 3;
        this.positions[position] += mass * deltaLambda * g[vertex * 3];
        this.positions[position + 1] += mass * deltaLambda * g[vertex * 3 + 1];
        this.positions[position + 2] += mass * deltaLambda * g[vertex * 3 + 2];
      }
    }
  }

  maxDisplacement() {
    let maximum = 0;
    for (let index = 0; index < this.positions.length; index += 3) {
      maximum = Math.max(maximum, Math.hypot(
        this.positions[index] - this.cage.rest[index],
        this.positions[index + 1] - this.cage.rest[index + 1],
        this.positions[index + 2] - this.cage.rest[index + 2]
      ));
    }
    return maximum;
  }
}
