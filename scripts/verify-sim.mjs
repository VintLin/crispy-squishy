// Headless verification of the physics cage, the irreversible shell model and
// the phase machine. Run with: node scripts/verify-sim.mjs
import { createSurface, generateCage } from "../src/squishyLabCage.js";
import { FIXED_DT, MATERIAL, SquishyBody } from "../src/squishyLabSolver.js";
import { PHASES, ShellModel, pressureAt, sustainAt } from "../src/shellModel.js";
import { SHAPES } from "../src/squishyShapes.js";

let failures = 0;
const results = [];

function check(name, condition, detail = "") {
  results.push({ name, ok: Boolean(condition), detail });
  if (!condition) failures += 1;
  console.log(`${condition ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

function createSim(shapeId) {
  const shape = SHAPES.find((candidate) => candidate.id === shapeId);
  const cage = generateCage(shape.physics);
  const surface = createSurface(cage, 30);
  const body = new SquishyBody(shape.physics);
  const shell = new ShellModel({ cage, surface, thickness: shape.shell.thickness });
  return { shape, cage, surface, body, shell };
}

function topContact(sim) {
  const { surface } = sim;
  let best = 0;
  for (let vertex = 1; vertex < surface.rest.length / 3; vertex += 1) {
    if (surface.rest[vertex * 3 + 1] > surface.rest[best * 3 + 1]) best = vertex;
  }
  const normals = sim.shell.restNormals;
  return {
    vertex: best,
    point: [surface.rest[best * 3], surface.rest[best * 3 + 1], surface.rest[best * 3 + 2]],
    normal: [normals[best * 3], normals[best * 3 + 1], normals[best * 3 + 2]],
  };
}

function step(sim, contact, intensity, sustain) {
  sim.body.setContact(contact ? { ...contact, intensity, sustain } : null);
  sim.body.step();
  sim.shell.step(FIXED_DT, {
    contact: contact ? { point: contact.point, normal: contact.normal } : null,
    pressure: contact ? intensity : 0,
    sustain,
    positions: sim.body.positions,
  });
}

function hold(sim, contact, seconds, { onStep } = {}) {
  const steps = Math.round(seconds / FIXED_DT);
  let elapsed = 0;
  for (let index = 0; index < steps; index += 1) {
    elapsed += FIXED_DT;
    step(sim, contact, pressureAt(elapsed), sustainAt(elapsed));
    if (onStep) onStep(index);
  }
}

function idle(sim, seconds) {
  const steps = Math.round(seconds / FIXED_DT);
  for (let index = 0; index < steps; index += 1) {
    step(sim, null, 0, 0);
  }
}

function finite(sim) {
  for (const value of sim.body.positions) {
    if (!Number.isFinite(value)) return false;
  }
  for (const value of sim.shell.damage) {
    if (!Number.isFinite(value)) return false;
  }
  return true;
}

function minY(sim) {
  let minimum = Infinity;
  for (let index = 1; index < sim.body.positions.length; index += 3) {
    minimum = Math.min(minimum, sim.body.positions[index]);
  }
  return minimum;
}

function damagedVertices(sim) {
  const list = [];
  for (let vertex = 0; vertex < sim.shell.vertexCount; vertex += 1) {
    if (sim.shell.damage[vertex] > 0) list.push(vertex);
  }
  return list;
}

// ---------------------------------------------------------------- 1. geometry
console.log("\n# 1. cage + surface initialisation for every shape");
for (const shape of SHAPES) {
  let error = null;
  let sim = null;
  try {
    sim = createSim(shape.id);
  } catch (caught) {
    error = caught;
  }
  check(`${shape.id}: cage builds`, !error, error ? String(error.message) : "");
  if (!sim) continue;
  const { cage, surface, shell } = sim;
  const volumes = Array.from(cage.volumes);
  check(
    `${shape.id}: no degenerate tetrahedron`,
    volumes.length === 750 && volumes.every((volume) => Number.isFinite(volume) && volume > 1e-7),
    `${volumes.length} tets, min volume ${Math.min(...volumes).toExponential(2)}`
  );
  check(
    `${shape.id}: surface + normals finite`,
    surface.rest.length / 3 > 4000
      && Array.from(surface.rest).every(Number.isFinite)
      && Array.from(shell.restNormals).every(Number.isFinite),
    `${surface.rest.length / 3} vertices`
  );
  idle(sim, 0.5);
  check(
    `${shape.id}: idle settle stays finite`,
    finite(sim) && sim.body.maxDisplacement() < 0.05,
    `max displacement ${sim.body.maxDisplacement().toFixed(4)}`
  );
}

// ------------------------------------------------- 2. local, irreversible press
console.log("\n# 2. first press damages only the contact region and never rolls back");
for (const shape of SHAPES) {
  const sim = createSim(shape.id);
  const contact = topContact(sim);
  const radius = sim.shell.damageRadius(0.88, 0);

  hold(sim, contact, 0.45);
  const damaged = damagedVertices(sim);
  const { rest } = sim.surface;
  const farthest = damaged.reduce(
    (maximum, vertex) => Math.max(
      maximum,
      Math.hypot(
        rest[vertex * 3] - contact.point[0],
        rest[vertex * 3 + 1] - contact.point[1],
        rest[vertex * 3 + 2] - contact.point[2]
      )
    ),
    0
  );
  check(
    `${shape.id}: damage stays local`,
    damaged.length > 0
      && damaged.length / sim.shell.vertexCount < 0.25
      && farthest < radius * 2.2,
    `${damaged.length} vertices (${(100 * damaged.length / sim.shell.vertexCount).toFixed(1)}%), farthest ${farthest.toFixed(3)} vs radius ${radius.toFixed(3)}`
  );
  check(`${shape.id}: no rupture yet`, sim.shell.rupturedCount === 0 && sim.shell.phase === "intact", sim.shell.phase);

  const damageBefore = Float32Array.from(sim.shell.damage);
  const displacementBefore = sim.body.maxDisplacement();
  idle(sim, 2.5);
  const damageAfter = sim.shell.damage;
  let grew = 0;
  for (let vertex = 0; vertex < damageAfter.length; vertex += 1) {
    if (damageAfter[vertex] < damageBefore[vertex]) grew += 1;
  }
  check(`${shape.id}: damage never rolls back after release`, grew === 0, `${grew} vertices lost damage`);
  check(
    `${shape.id}: dough keeps its plastic dent`,
    sim.body.maxDisplacement() > displacementBefore * 0.6 && sim.body.maxDisplacement() > 0.04,
    `peak ${displacementBefore.toFixed(3)} → settled ${sim.body.maxDisplacement().toFixed(3)}`
  );

  hold(sim, contact, 1.2);
  check(
    `${shape.id}: holding longer opens a local rupture`,
    sim.shell.rupturedCount > 0 && sim.shell.phase !== "intact",
    `${sim.shell.rupturedCount} ruptured vertices, phase ${sim.shell.phase}`
  );
  const rupturedBefore = sim.shell.rupturedCount;
  const crumbBefore = sim.shell.crumbCount;
  idle(sim, 2);
  check(
    `${shape.id}: opening and crumbs survive release`,
    sim.shell.rupturedCount === rupturedBefore && sim.shell.crumbCount === crumbBefore,
    `${sim.shell.rupturedCount} ruptured, ${sim.shell.crumbCount} crumbs`
  );
}

// --------------------------------------------- 3. monotonic phase progression
console.log("\n# 3. sustained press + drag walks the phase machine forward only");
for (const shape of SHAPES) {
  const sim = createSim(shape.id);
  const base = topContact(sim);
  let previousPhase = 0;
  let previousProgress = 0;
  let previousRuptured = 0;
  let previousDamageSum = 0;
  let regression = 0;
  let unstable = 0;
  let lowest = Infinity;
  const seen = [sim.shell.phase];
  const timeline = [];

  const seconds = 60;
  const steps = Math.round(seconds / FIXED_DT);
  let elapsed = 0;
  for (let index = 0; index < steps; index += 1) {
    elapsed += FIXED_DT;
    // drag the contact point across the top of the squishy
    const sweep = Math.sin(elapsed * 1.7) * 0.45;
    const contact = {
      point: [base.point[0] + sweep, base.point[1], base.point[2] + Math.cos(elapsed * 1.3) * 0.25],
      normal: base.normal,
    };
    step(sim, contact, pressureAt(elapsed), sustainAt(elapsed));

    const shell = sim.shell;
    let damageSum = 0;
    for (let vertex = 0; vertex < shell.vertexCount; vertex += 1) {
      damageSum += shell.damage[vertex];
    }
    if (shell.phaseIndex < previousPhase || shell.kneadProgress < previousProgress - 1e-9
      || shell.rupturedCount < previousRuptured || damageSum < previousDamageSum - 1e-6) {
      regression += 1;
    }
    previousPhase = shell.phaseIndex;
    previousProgress = shell.kneadProgress;
    previousRuptured = shell.rupturedCount;
    previousDamageSum = damageSum;
    if (seen[seen.length - 1] !== shell.phase) seen.push(shell.phase);
    if (timeline.length === 0 || timeline[timeline.length - 1].phase !== shell.phase) {
      timeline.push({ phase: shell.phase, at: elapsed });
    }
    lowest = Math.min(lowest, minY(sim));
    if (!finite(sim) || sim.body.maxDisplacement() > 2.4) unstable += 1;
  }

  const shell = sim.shell;
  check(
    `${shape.id}: phases advance monotonically`,
    regression === 0,
    `sequence ${seen.join(" → ")} (${timeline.map((entry) => `${entry.phase}@${entry.at.toFixed(1)}s`).join(", ")})`
  );
  check(
    `${shape.id}: reaches merged`,
    shell.phase === "merged" && shell.kneadProgress > 0.98 && shell.absorbedFraction > 0.98,
    `phase ${shell.phase}, knead ${shell.kneadProgress.toFixed(3)}, absorbed ${shell.absorbedFraction.toFixed(3)}, integrity ${shell.shellIntegrity.toFixed(3)}`
  );
  check(
    `${shape.id}: no NaN, no divergence, no floor penetration`,
    unstable === 0 && lowest >= MATERIAL.floorY - 1e-6 && sim.body.safetyBackoffs < steps * 0.05,
    `unstable steps ${unstable}, lowest y ${lowest.toFixed(4)}, safety backoffs ${sim.body.safetyBackoffs}`
  );
  check(
    `${shape.id}: crumbs were consumed, not deleted`,
    shell.crumbMassTotal > 0 && shell.crumbCount === 0,
    `${shell.crumbMassTotal.toFixed(1)} mass units spawned, ${shell.crumbCount} left`
  );
}

// ------------------------------------------------------------------- 4. reset
console.log("\n# 4. reset() returns a brand new squishy");
{
  const sim = createSim("rice-cake");
  const contact = topContact(sim);
  hold(sim, contact, 6);
  check("pre-reset state is damaged", sim.shell.phase !== "intact" && sim.shell.rupturedCount > 0, sim.shell.phase);
  sim.shell.reset();
  sim.body.reset();
  const clean = sim.shell.phase === "intact"
    && sim.shell.rupturedCount === 0
    && sim.shell.crumbCount === 0
    && sim.shell.kneadProgress === 0
    && sim.shell.damage.every((value) => value === 0)
    && sim.shell.mix.every((value) => value === 0)
    && sim.body.maxDisplacement() === 0;
  check("reset restores intact", clean, `phase ${sim.shell.phase}`);
  idle(sim, 0.5);
  check("post-reset stays intact", sim.shell.phase === "intact" && sim.shell.rupturedCount === 0, sim.shell.phase);
}

// --------------------------------------------------- 5. violent stress input
console.log("\n# 5. violent input stays bounded");
{
  const sim = createSim("bear");
  const base = topContact(sim);
  let unstable = 0;
  let lowest = Infinity;
  for (let index = 0; index < 4000; index += 1) {
    const jitter = Math.sin(index * 0.37) * 0.9;
    const contact = {
      point: [base.point[0] + jitter, base.point[1], base.point[2] + Math.cos(index * 0.21) * 0.9],
      normal: [Math.sin(index * 0.11), 0.6, Math.cos(index * 0.11)],
    };
    step(sim, contact, 1, 1);
    lowest = Math.min(lowest, minY(sim));
    if (!finite(sim) || sim.body.maxDisplacement() > 2.4) unstable += 1;
  }
  check(
    "bear: violent stepping stays finite and above the table",
    unstable === 0 && lowest >= MATERIAL.floorY - 1e-6,
    `unstable ${unstable}, lowest y ${lowest.toFixed(4)}, max displacement ${sim.body.maxDisplacement().toFixed(3)}`
  );
}

console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`} (${results.length} assertions, ${PHASES.length} phases)`);
process.exit(failures === 0 ? 0 : 1);
