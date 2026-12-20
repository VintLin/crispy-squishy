import { compilePhysicsSpec } from "./catalog";
import { generateVolumeCage, mapShapePoint, signedVolume } from "./volumeMesh";

export const FIXED_DT = 1 / 120;

export const STANDARD_PRESS = {
  logicalPoint: [0.2, 1, 0.2],
  normal: [0, 1, 0],
  rampSeconds: 0.85,
  maximumIntensity: 0.88,
  sustainStartSeconds: 1,
  sustainRampSeconds: 5,
};

export function sustainedPressureAt(elapsedSeconds) {
  const t = Math.max(
    0,
    Math.min(1, (elapsedSeconds - STANDARD_PRESS.sustainStartSeconds) / STANDARD_PRESS.sustainRampSeconds)
  );
  return t * t * (3 - 2 * t);
}

export function pressureAt(elapsedSeconds, drag = 0) {
  const t = Math.max(0, Math.min(1, elapsedSeconds / STANDARD_PRESS.rampSeconds));
  return Math.max(0, Math.min(1, (1 - (1 - t) ** 2) * STANDARD_PRESS.maximumIntensity + drag));
}

export function standardContact(cage, elapsedSeconds) {
  const q = STANDARD_PRESS.logicalPoint;
  return {
    point: mapShapePoint(q[0], q[1], q[2], cage.radii, cage.shape),
    normal: STANDARD_PRESS.normal,
    intensity: pressureAt(elapsedSeconds),
    sustain: sustainedPressureAt(elapsedSeconds),
  };
}

export class SoftBody {
  constructor(spec, shape = "sugar-cube") {
    this.spec = spec;
    this.config = compilePhysicsSpec(spec);
    this.cage = generateVolumeCage(spec, 5, shape);
    this.positions = this.cage.rest.slice();
    this.previous = this.positions.slice();
    this.velocity = new Float64Array(this.positions.length);
    this.memory = new Float64Array(this.positions.length);
    this.previousMemory = new Float64Array(this.positions.length);
    this.plasticMemory = new Float64Array(this.positions.length);
    this.previousPlasticMemory = new Float64Array(this.positions.length);
    this.plasticMode = false;
    this.targets = this.positions.slice();
    this.edgeTargets = this.cage.lengths.slice();
    this.volumeTargets = this.cage.volumes.slice();
    this.edgeLambda = this.edgeTargets.slice();
    this.volumeLambda = this.volumeTargets.slice();
    this.gradient = new Float64Array(12);
    this.influence = new Float64Array(this.cage.inverseMass.length);
    this.contact = null;
    this.contacts = [];
    this.time = 0;
    this.safetyBackoffs = 0;
  }

  setMaterial(spec) {
    this.spec = spec;
    this.config = compilePhysicsSpec(spec);
  }

  setPlasticMode(enabled) {
    this.plasticMode = Boolean(enabled);
  }

  reset() {
    this.positions.set(this.cage.rest);
    this.velocity.fill(0);
    this.memory.fill(0);
    this.plasticMemory.fill(0);
    this.previousPlasticMemory.fill(0);
    this.contact = null;
    this.contacts = [];
    this.time = 0;
  }

  setContact(contact) {
    this.setContacts(contact ? [contact] : []);
  }

  setContacts(contacts) {
    if (!Array.isArray(contacts) || contacts.length === 0) {
      this.contacts = [];
      this.contact = null;
      return;
    }
    const valid = contacts.filter(
      (contact) =>
        contact &&
        [...contact.point, ...contact.normal, contact.intensity, contact.sustain ?? 0].every(Number.isFinite) &&
        Math.hypot(...contact.normal) >= 0.5
    );
    if (valid.length === 0) {
      this.contacts = [];
      this.contact = null;
      return;
    }
    this.contacts = valid.map((contact) => {
      const len = Math.hypot(...contact.normal);
      return {
        point: [...contact.point],
        normal: contact.normal.map((v) => v / len),
        tangent: contact.tangent && contact.tangent.every(Number.isFinite) ? [...contact.tangent] : [0, 0, 0],
        intensity: Math.max(0, Math.min(1, contact.intensity)),
        sustain: Math.max(0, Math.min(1, contact.sustain ?? 0)),
      };
    });
    this.contact = this.contacts.reduce((strongest, contact) =>
      !strongest || contact.intensity > strongest.intensity ? contact : strongest, null);
  }

  setLegacyContact(contact) {
    if (
      contact &&
      (![...contact.point, ...contact.normal, contact.intensity, contact.sustain ?? 0].every(Number.isFinite) ||
        Math.hypot(...contact.normal) < 0.5)
    ) {
      this.contact = null;
      return;
    }
    if (!contact) {
      this.contact = null;
      return;
    }
    const len = Math.hypot(...contact.normal);
    const tangent = contact.tangent && contact.tangent.every(Number.isFinite) ? [...contact.tangent] : [0, 0, 0];
    this.contact = {
      point: [...contact.point],
      normal: contact.normal.map((v) => v / len),
      tangent,
      intensity: Math.max(0, Math.min(1, contact.intensity)),
      sustain: Math.max(0, Math.min(1, contact.sustain ?? 0)),
    };
    this.contacts = [this.contact];
  }

  step(h = FIXED_DT) {
    const { rest, inverseMass: mass, edges, tets, volumes } = this.cage;
    const p = this.positions;
    const cfg = this.config;
    this.previous.set(p);
    this.previousMemory.set(this.memory);
    this.previousPlasticMemory.set(this.plasticMemory);
    this.time += h;

    const damping = Math.exp(-cfg.dampingRate * h);
    const creep = 1 - Math.exp(-h / cfg.creepTau);
    const decay = Math.exp(-h / cfg.recoveryTau);
    const plasticCreep = 1 - Math.exp(-h / 0.14);
    const plasticSpringDecay = Math.exp(-h / 0.35);

    for (let i = 0; i < p.length; i += 1) {
      if (this.plasticMode) {
        if (this.contacts.length > 0) {
          const disp = p[i] - rest[i];
          const nextPlastic = this.plasticMemory[i] + (0.86 * disp - this.plasticMemory[i]) * plasticCreep;
          this.plasticMemory[i] = Math.max(-0.72, Math.min(0.72, nextPlastic));
          this.memory[i] += (0.94 * disp - this.memory[i]) * plasticCreep;
        } else {
          this.memory[i] =
            this.plasticMemory[i] + (this.memory[i] - this.plasticMemory[i]) * plasticSpringDecay;
        }
      } else if (this.contacts.length > 0) {
        this.memory[i] += (cfg.memoryFraction * (p[i] - rest[i]) - this.memory[i]) * creep;
      } else {
        this.memory[i] *= decay;
      }
      this.targets[i] = rest[i] + this.memory[i];
      p[i] += this.velocity[i] * damping * h;
    }

    for (let e = 0; e < this.edgeTargets.length; e += 1) {
      const a = edges[e * 2] * 3;
      const b = edges[e * 2 + 1] * 3;
      const q = this.targets;
      this.edgeTargets[e] = Math.hypot(q[a] - q[b], q[a + 1] - q[b + 1], q[a + 2] - q[b + 2]);
    }

    for (let t = 0; t < volumes.length; t += 1) {
      const j = t * 4;
      const v = signedVolume(this.targets, tets[j], tets[j + 1], tets[j + 2], tets[j + 3]);
      const comp = this.plasticMode ? 0.28 : this.spec.compressibility;
      this.volumeTargets[t] = Math.max(volumes[t] * 0.4, volumes[t] + (v - volumes[t]) * comp);
    }

    const contactSize = Math.min(...this.cage.radii);

    this.influence.fill(0);
    for (const contact of this.contacts) {
      for (let i = 0; i < mass.length; i += 1) {
        const dx = rest[i * 3] - contact.point[0];
        const dy = rest[i * 3 + 1] - contact.point[1];
        const dz = rest[i * 3 + 2] - contact.point[2];
        const d2 = dx * dx + dy * dy + dz * dz;
        const radius = contactSize * (0.65 + 0.48 * Math.sqrt(contact.intensity)) * (1 + 0.22 * contact.sustain);
        const influence = Math.exp((-2.5 * d2) / (radius * radius));
        this.influence[i] = Math.min(1, this.influence[i] + influence * contact.intensity * 0.72);
      }
    }

    this.edgeLambda.fill(0);
    this.volumeLambda.fill(0);

    for (let iter = 0; iter < 6; iter += 1) {
      this.solveEdges(h);
      this.solveVolumes(h, false);
      const alpha = cfg.tetherCompliance / (h * h);
      const tether = 1 / (1 + alpha) / 6;

      for (let i = 0; i < mass.length; i += 1) {
        const j = i * 3;
        if (!mass[i]) {
          p[j] = rest[j];
          p[j + 1] = rest[j + 1];
          p[j + 2] = rest[j + 2];
          continue;
        }
        for (let a = 0; a < 3; a += 1) {
          p[j + a] += (this.targets[j + a] - p[j + a]) * tether;
        }
        if (this.contacts.length > 0 && this.influence[i] > 0.012) {
          for (const contact of this.contacts) {
            const dx = rest[j] - contact.point[0];
            const dy = rest[j + 1] - contact.point[1];
            const dz = rest[j + 2] - contact.point[2];
            const radius = contactSize * (0.65 + 0.48 * Math.sqrt(contact.intensity)) * (1 + 0.22 * contact.sustain);
            const w = Math.exp((-2.5 * (dx * dx + dy * dy + dz * dz)) / (radius * radius));
            if (w <= 0.012) continue;
            const depth = contactSize * 0.65 * contact.intensity * w * (1 + 0.95 * contact.sustain);
            const along = (p[j] - rest[j]) * contact.normal[0] + (p[j + 1] - rest[j + 1]) * contact.normal[1] + (p[j + 2] - rest[j + 2]) * contact.normal[2];
            const correction = Math.min(0, -depth - along) / (1 + cfg.contactCompliance / (h * h * w));
            for (let a = 0; a < 3; a += 1) p[j + a] += contact.normal[a] * correction * 0.72;
            if (this.plasticMode) {
              const shear = 0.045 * w * (0.4 + contact.intensity);
              p[j] += contact.tangent[0] * shear;
              p[j + 1] += contact.tangent[1] * shear * 0.35;
              p[j + 2] += contact.tangent[2] * shear;
            }
          }
        }
        p[j + 1] = Math.max(0.035, p[j + 1]);
      }

      this.solveVolumes(h, true);
    }

    let safe = true;
    for (let t = 0; t < volumes.length; t += 1) {
      const j = t * 4;
      if (signedVolume(p, tets[j], tets[j + 1], tets[j + 2], tets[j + 3]) < volumes[t] * 0.17) {
        safe = false;
        break;
      }
    }
    for (let i = 0; i < p.length; i += 1) {
      if (!Number.isFinite(p[i]) || Math.abs(p[i] - rest[i]) > 2.5) {
        safe = false;
        break;
      }
    }
    if (!safe) {
      p.set(this.previous);
      this.velocity.fill(0);
      this.memory.set(this.previousMemory);
      this.plasticMemory.set(this.previousPlasticMemory);
      this.safetyBackoffs += 1;
    } else {
      for (let i = 0; i < p.length; i += 1) {
        this.velocity[i] = (p[i] - this.previous[i]) / h;
      }
    }
  }

  solveEdges(h) {
    const { edges, inverseMass: mass } = this.cage;
    const p = this.positions;
    const alpha = this.config.edgeCompliance / (h * h);
    for (let e = 0; e < this.edgeTargets.length; e += 1) {
      const a = edges[e * 2];
      const b = edges[e * 2 + 1];
      const i = a * 3;
      const j = b * 3;
      const w = mass[a] + mass[b];
      if (!w) continue;
      const dx = p[i] - p[j];
      const dy = p[i + 1] - p[j + 1];
      const dz = p[i + 2] - p[j + 2];
      const length = Math.hypot(dx, dy, dz);
      if (length < 1e-8) continue;
      const dl = (-(length - this.edgeTargets[e]) - alpha * this.edgeLambda[e]) / (w + alpha);
      this.edgeLambda[e] += dl;
      const s = dl / length;
      p[i] += dx * s * mass[a];
      p[i + 1] += dy * s * mass[a];
      p[i + 2] += dz * s * mass[a];
      p[j] -= dx * s * mass[b];
      p[j + 1] -= dy * s * mass[b];
      p[j + 2] -= dz * s * mass[b];
    }
  }

  solveVolumes(h, barrier) {
    const { tets, volumes, inverseMass: mass } = this.cage;
    const p = this.positions;
    const g = this.gradient;
    const alpha = barrier ? 0 : this.config.volumeCompliance / (h * h);

    for (let t = 0; t < volumes.length; t += 1) {
      const j = t * 4;
      const a = tets[j] * 3;
      const b = tets[j + 1] * 3;
      const c = tets[j + 2] * 3;
      const d = tets[j + 3] * 3;
      const v = signedVolume(p, tets[j], tets[j + 1], tets[j + 2], tets[j + 3]);
      const target = barrier ? volumes[t] * 0.22 : this.volumeTargets[t];
      if (barrier && v >= target) continue;

      const bx = p[b] - p[a];
      const by = p[b + 1] - p[a + 1];
      const bz = p[b + 2] - p[a + 2];
      const cx = p[c] - p[a];
      const cy = p[c + 1] - p[a + 1];
      const cz = p[c + 2] - p[a + 2];
      const dx = p[d] - p[a];
      const dy = p[d + 1] - p[a + 1];
      const dz = p[d + 2] - p[a + 2];
      const s = 1 / (6 * volumes[t]);

      g[3] = (cy * dz - cz * dy) * s;
      g[4] = (cz * dx - cx * dz) * s;
      g[5] = (cx * dy - cy * dx) * s;
      g[6] = (dy * bz - dz * by) * s;
      g[7] = (dz * bx - dx * bz) * s;
      g[8] = (dx * by - dy * bx) * s;
      g[9] = (by * cz - bz * cy) * s;
      g[10] = (bz * cx - bx * cz) * s;
      g[11] = (bx * cy - by * cx) * s;
      for (let k = 0; k < 3; k += 1) {
        g[k] = -g[3 + k] - g[6 + k] - g[9 + k];
      }

      let denominator = alpha;
      for (let k = 0; k < 4; k += 1) {
        for (let axis = 0; axis < 3; axis += 1) {
          denominator += mass[tets[j + k]] * g[k * 3 + axis] ** 2;
        }
      }
      if (denominator < 1e-12) continue;

      const lambda = barrier ? 0 : this.volumeLambda[t];
      const dl = (-(v - target) / volumes[t] - alpha * lambda) / denominator;
      if (!barrier) this.volumeLambda[t] += dl;

      for (let k = 0; k < 4; k += 1) {
        for (let axis = 0; axis < 3; axis += 1) {
          p[tets[j + k] * 3 + axis] += mass[tets[j + k]] * dl * g[k * 3 + axis];
        }
      }
    }
  }

  maxDisplacement() {
    let max = 0;
    for (let i = 0; i < this.positions.length; i += 3) {
      const posErr = Math.hypot(
        this.positions[i] - this.targets[i],
        this.positions[i + 1] - this.targets[i + 1],
        this.positions[i + 2] - this.targets[i + 2]
      );
      const memErr = this.plasticMode
        ? Math.hypot(
            this.memory[i] - this.plasticMemory[i],
            this.memory[i + 1] - this.plasticMemory[i + 1],
            this.memory[i + 2] - this.plasticMemory[i + 2]
          )
        : Math.hypot(this.memory[i], this.memory[i + 1], this.memory[i + 2]);
      max = Math.max(max, posErr, memErr);
    }
    return max;
  }
}

export class FixedClock {
  constructor() {
    this.accumulator = 0;
    this.droppedSeconds = 0;
  }

  advance(elapsed, step) {
    if (!Number.isFinite(elapsed) || elapsed < 0) return 0;
    if (elapsed > 0.25) {
      this.accumulator = 0;
      this.droppedSeconds += elapsed;
      return 0;
    }
    this.accumulator += elapsed;
    let steps = 0;
    while (this.accumulator + 1e-10 >= FIXED_DT && steps < 8) {
      step();
      this.accumulator -= FIXED_DT;
      steps += 1;
    }
    if (this.accumulator >= FIXED_DT) {
      this.droppedSeconds += this.accumulator;
      this.accumulator = 0;
    }
    return steps;
  }

  pause() {
    this.accumulator = 0;
  }
}
