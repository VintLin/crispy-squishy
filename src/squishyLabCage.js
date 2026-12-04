const CAGE_CELLS = 5;

const SHAPE_SCALE = {
  rice: [1.42, 0.62, 0.9],
  strawberry: [1.08, 0.9, 0.86],
  bear: [1.28, 0.72, 0.96],
  cream: [1.36, 0.72, 0.94],
};

const permutations = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

function id(x, y, z, cells = CAGE_CELLS) {
  const size = cells + 1;
  return x + size * (y + size * z);
}

export function roundedPoint(x, y, z, radii) {
  const px = x * Math.sqrt(Math.max(0, 1 - y * y / 2 - z * z / 2 + y * y * z * z / 3));
  const py = y * Math.sqrt(Math.max(0, 1 - z * z / 2 - x * x / 2 + z * z * x * x / 3));
  const pz = z * Math.sqrt(Math.max(0, 1 - x * x / 2 - y * y / 2 + x * x * y * y / 3));
  return [px * radii[0], radii[1] * (py + 1) + 0.04, pz * radii[2]];
}

export function shapePoint(x, y, z, radii, shape = "rice") {
  const unit = roundedPoint(x, y, z, [1, 1, 1]);
  const sx = unit[0];
  const sy = unit[1] - 1.04;
  const sz = unit[2];

  if (shape === "strawberry") {
    const taper = 0.62 + 0.38 * ((sy + 1) / 2);
    return [sx * radii[0] * taper, (sy + 1) * radii[1] + 0.04, sz * radii[2] * taper];
  }

  if (shape === "bear") {
    const ears = Math.exp(-(((sx - 0.58) / 0.2) ** 2)) + Math.exp(-(((sx + 0.58) / 0.2) ** 2));
    return [sx * radii[0], (sy + 1 + 0.22 * ears * ((sy + 1) / 2) ** 6) * radii[1] + 0.04, sz * radii[2]];
  }

  return [
    (x * 0.7 + sx * 0.3) * radii[0],
    (y * 0.7 + sy * 0.3 + 1) * radii[1] + 0.04,
    (z * 0.7 + sz * 0.3) * radii[2],
  ];
}

export function signedVolume(positions, a, b, c, d) {
  a *= 3;
  b *= 3;
  c *= 3;
  d *= 3;
  const bx = positions[b] - positions[a];
  const by = positions[b + 1] - positions[a + 1];
  const bz = positions[b + 2] - positions[a + 2];
  const cx = positions[c] - positions[a];
  const cy = positions[c + 1] - positions[a + 1];
  const cz = positions[c + 2] - positions[a + 2];
  const dx = positions[d] - positions[a];
  const dy = positions[d + 1] - positions[a + 1];
  const dz = positions[d + 2] - positions[a + 2];
  return (bx * (cy * dz - cz * dy) + by * (cz * dx - cx * dz) + bz * (cx * dy - cy * dx)) / 6;
}

export function generateCage(shape = "rice", cells = CAGE_CELLS) {
  const radii = SHAPE_SCALE[shape] ?? SHAPE_SCALE.rice;
  const size = cells + 1;
  const count = size ** 3;
  const rest = new Float64Array(count * 3);
  const logical = new Float64Array(count * 3);
  const inverseMass = new Float64Array(count).fill(1);

  for (let z = 0; z < size; z += 1) {
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const vertex = id(x, y, z, cells);
        const q = [2 * x / cells - 1, 2 * y / cells - 1, 2 * z / cells - 1];
        logical.set(q, vertex * 3);
        rest.set(shapePoint(...q, radii, shape), vertex * 3);
      }
    }
  }

  const minimumY = Math.min(...Array.from({ length: count }, (_, vertex) => rest[vertex * 3 + 1]));
  for (let vertex = 0; vertex < count; vertex += 1) {
    if (rest[vertex * 3 + 1] < minimumY + radii[1] * 0.16) {
      inverseMass[vertex] = 0;
    }
  }

  const tets = [];
  const volumes = [];
  const edgeSet = new Set();
  const addEdge = (a, b) => edgeSet.add([a, b].sort((first, second) => first - second).join(","));

  for (let z = 0; z < cells; z += 1) {
    for (let y = 0; y < cells; y += 1) {
      for (let x = 0; x < cells; x += 1) {
        for (const order of permutations) {
          const cursor = [x, y, z];
          const vertices = [id(...cursor, cells)];
          for (const axis of order) {
            cursor[axis] += 1;
            vertices.push(id(...cursor, cells));
          }

          let volume = signedVolume(rest, ...vertices);
          const logicalVolume = signedVolume(logical, ...vertices);
          if (volume * logicalVolume <= 0) {
            throw new Error("Folded squishy tetrahedron");
          }
          if (volume < 0) {
            [vertices[1], vertices[2]] = [vertices[2], vertices[1]];
            volume = -volume;
          }
          if (!Number.isFinite(volume) || volume < 1e-7) {
            throw new Error("Degenerate squishy tetrahedron");
          }

          tets.push(...vertices);
          volumes.push(volume);
          for (let first = 0; first < 4; first += 1) {
            for (let second = first + 1; second < 4; second += 1) {
              addEdge(vertices[first], vertices[second]);
            }
          }
        }
      }
    }
  }

  const edges = Uint16Array.from([...edgeSet].flatMap((edge) => edge.split(",").map(Number)));
  const lengths = new Float64Array(edges.length / 2);
  for (let edge = 0; edge < lengths.length; edge += 1) {
    const a = edges[edge * 2] * 3;
    const b = edges[edge * 2 + 1] * 3;
    lengths[edge] = Math.hypot(rest[a] - rest[b], rest[a + 1] - rest[b + 1], rest[a + 2] - rest[b + 2]);
  }

  return { rest, logical, inverseMass, tets: Uint16Array.from(tets), volumes: Float64Array.from(volumes), edges, lengths, cells, radii, shape };
}

export function createSurface(cage, subdivisions = 30) {
  const rest = [];
  const logical = [];
  const indices = [];
  const nodes = [];
  const weights = [];
  const offsets = [0];
  const map = new Map();
  const { cells } = cage;

  const vertex = (q) => {
    const key = q.map((value) => Math.round(value * subdivisions)).join(",");
    const existing = map.get(key);
    if (existing !== undefined) {
      return existing;
    }

    const index = rest.length / 3;
    map.set(key, index);
    rest.push(...shapePoint(...q, cage.radii, cage.shape));
    logical.push(...q);

    const grid = q.map((value) => (value + 1) * cells / 2);
    const cell = grid.map((value) => Math.min(cells - 1, Math.floor(value)));
    const fraction = grid.map((value, axis) => value - cell[axis]);
    const order = [0, 1, 2].sort((first, second) => fraction[second] - fraction[first]);
    const path = [...cell];
    nodes.push(id(...path, cells));
    for (const axis of order) {
      path[axis] += 1;
      nodes.push(id(...path, cells));
    }
    weights.push(
      1 - fraction[order[0]],
      fraction[order[0]] - fraction[order[1]],
      fraction[order[1]] - fraction[order[2]],
      fraction[order[2]]
    );
    offsets.push(nodes.length);
    return index;
  };

  for (let axis = 0; axis < 3; axis += 1) {
    const other = [0, 1, 2].filter((candidate) => candidate !== axis);
    for (const sign of [-1, 1]) {
      const grid = [];
      for (let v = 0; v <= subdivisions; v += 1) {
        for (let u = 0; u <= subdivisions; u += 1) {
          const q = [0, 0, 0];
          q[axis] = sign;
          q[other[0]] = u * 2 / subdivisions - 1;
          q[other[1]] = v * 2 / subdivisions - 1;
          grid.push(vertex(q));
        }
      }
      for (let v = 0; v < subdivisions; v += 1) {
        for (let u = 0; u < subdivisions; u += 1) {
          const a = grid[u + (subdivisions + 1) * v];
          const b = grid[u + 1 + (subdivisions + 1) * v];
          const c = grid[u + (subdivisions + 1) * (v + 1)];
          const d = grid[u + 1 + (subdivisions + 1) * (v + 1)];
          if ((axis === 1 ? -1 : 1) * sign > 0) {
            indices.push(a, b, c, b, d, c);
          } else {
            indices.push(a, c, b, b, c, d);
          }
        }
      }
    }
  }

  return {
    rest: Float32Array.from(rest),
    logical: Float32Array.from(logical),
    indices: Uint16Array.from(indices),
    nodes: Uint16Array.from(nodes),
    weights: Float64Array.from(weights),
    offsets: Uint32Array.from(offsets),
  };
}

export function embedSurface(cage, positions, surface, output) {
  for (let vertex = 0; vertex < surface.rest.length / 3; vertex += 1) {
    for (let axis = 0; axis < 3; axis += 1) {
      let displacement = 0;
      for (let index = surface.offsets[vertex]; index < surface.offsets[vertex + 1]; index += 1) {
        const particle = surface.nodes[index] * 3 + axis;
        displacement += surface.weights[index] * (positions[particle] - cage.rest[particle]);
      }
      output[vertex * 3 + axis] = surface.rest[vertex * 3 + axis] + displacement;
    }
  }
}

export function surfaceDepth(surface, positions, point, normal) {
  let depth = 0;
  for (let index = 0; index < point.nodes.length; index += 1) {
    const vertex = point.nodes[index];
    depth += point.weights[index] * (
      (surface.rest[vertex * 3] - positions[vertex * 3]) * normal[0]
      + (surface.rest[vertex * 3 + 1] - positions[vertex * 3 + 1]) * normal[1]
      + (surface.rest[vertex * 3 + 2] - positions[vertex * 3 + 2]) * normal[2]
    );
  }
  return depth;
}

export { SHAPE_SCALE };
