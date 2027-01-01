import { clamp, createPrng } from './prng';

/**
 * Deterministic force layout (repulsion, springs, gravity) in unit space.
 * O(ticks * n^2), so it is only ever called from inside a Web Worker.
 * Returns interleaved x, y pairs normalised to 0..1.
 */
export function computeForceLayout(
  adjacency: readonly (readonly number[])[],
  seed: number,
  ticks = 220,
): Float32Array {
  const n = adjacency.length;
  const rand = createPrng(seed + 7919);
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  for (let i = 0; i < n; i += 1) {
    const angle = i * 2.399963229728653;
    const radius = 0.45 * Math.sqrt((i + 0.5) / n);
    x[i] = radius * Math.cos(angle) + (rand() - 0.5) * 0.02;
    y[i] = radius * Math.sin(angle) + (rand() - 0.5) * 0.02;
  }

  const spacing = 0.9 / Math.sqrt(n);
  const fx = new Float64Array(n);
  const fy = new Float64Array(n);
  for (let tick = 0; tick < ticks; tick += 1) {
    const cooling = 0.05 * (1 - tick / ticks) + 0.001;
    fx.fill(0);
    fy.fill(0);
    for (let i = 0; i < n; i += 1) {
      for (let j = i + 1; j < n; j += 1) {
        const dx = x[i] - x[j];
        const dy = y[i] - y[j];
        const distSq = dx * dx + dy * dy + 1e-5;
        const force = (spacing * spacing) / distSq;
        fx[i] += dx * force;
        fy[i] += dy * force;
        fx[j] -= dx * force;
        fy[j] -= dy * force;
      }
    }
    for (let i = 0; i < n; i += 1) {
      for (const j of adjacency[i]) {
        if (j <= i) continue;
        const dx = x[j] - x[i];
        const dy = y[j] - y[i];
        const pull = (Math.hypot(dx, dy) / spacing) * 0.55;
        fx[i] += dx * pull;
        fy[i] += dy * pull;
        fx[j] -= dx * pull;
        fy[j] -= dy * pull;
      }
      fx[i] -= x[i] * 0.9;
      fy[i] -= y[i] * 0.9;
    }
    for (let i = 0; i < n; i += 1) {
      const magnitude = Math.hypot(fx[i], fy[i]) || 1e-9;
      const step = Math.min(magnitude, cooling);
      x[i] += (fx[i] / magnitude) * step;
      y[i] += (fy[i] / magnitude) * step;
    }
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < n; i += 1) {
    minX = Math.min(minX, x[i]);
    maxX = Math.max(maxX, x[i]);
    minY = Math.min(minY, y[i]);
    maxY = Math.max(maxY, y[i]);
  }
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i += 1) {
    out[i * 2] = clamp((x[i] - minX) / (maxX - minX || 1), 0, 1);
    out[i * 2 + 1] = clamp((y[i] - minY) / (maxY - minY || 1), 0, 1);
  }
  return out;
}
