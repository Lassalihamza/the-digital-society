import { createPrng, gaussian } from './prng';

/** Fifteen accounts: 0–2 are hubs, 3–14 each follow two hubs and one peer. */
export const SMALL_TOWN_SIZE = 15;
export const SMALL_TOWN_EDGES: readonly (readonly [number, number])[] = (() => {
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 2],
  ];
  for (let i = 0; i < 12; i += 1) {
    const person = i + 3;
    const first = Math.floor(i / 4);
    edges.push([first, person], [(first + 1) % 3, person]);
    if (i % 2 === 0) edges.push([person, person + 1]);
  }
  return edges;
})();

/** People outside the group for whom more than half of their contacts are in it. */
export function fooledBy(voices: ReadonlySet<number>): number[] {
  const seen = Array.from({ length: SMALL_TOWN_SIZE }, () => ({ total: 0, loud: 0 }));
  for (const [a, b] of SMALL_TOWN_EDGES) {
    seen[a].total += 1;
    seen[b].total += 1;
    if (voices.has(b)) seen[a].loud += 1;
    if (voices.has(a)) seen[b].loud += 1;
  }
  return seen.flatMap((s, i) => (!voices.has(i) && s.loud * 2 > s.total ? [i] : []));
}

export interface CloudPoint {
  x: number;
  y: number;
}

/** Points in standard units whose sample correlation is exactly `r`. */
export function correlatedCloud(r: number, n: number, seed: number): CloudPoint[] {
  const rand = createPrng(seed);
  const standardise = (values: number[]) => {
    const mean = values.reduce((a, b) => a + b, 0) / n;
    const sd = Math.sqrt(values.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
    return values.map((v) => (v - mean) / sd);
  };
  const x = standardise(Array.from({ length: n }, () => gaussian(rand)));
  const noise = standardise(Array.from({ length: n }, () => gaussian(rand)));
  const overlap = x.reduce((sum, v, i) => sum + v * noise[i], 0) / n;
  const free = standardise(noise.map((v, i) => v - overlap * x[i]));
  const rest = Math.sqrt(1 - r * r);
  return x.map((v, i) => ({ x: v, y: r * v + rest * free[i] }));
}
