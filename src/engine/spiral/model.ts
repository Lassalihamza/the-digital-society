import { clamp, createPrng, gaussian, shuffled } from '../prng';

export type SpiralNetwork = 'neighbourhood' | 'hubs' | 'random';

export interface SpiralParams {
  /** Share (%) of agents who privately hold the minority opinion. */
  minorityPct: number;
  /** Share (%) of the minority camp that always speaks, whatever the climate. */
  vocalPct: number;
  /** Mean perceived support (%) an agent needs before speaking. */
  fearPct: number;
  /** Weight (%) of the media climate in each agent's perception. */
  mediaPct: number;
  /** Share (%) of media coverage given to the minority opinion. */
  coveragePct: number;
  network: SpiralNetwork;
  seed: number;
}

export const SPIRAL_AGENTS = 140;
export const SPIRAL_STEPS = 40;

export const SPIRAL_DEFAULTS: SpiralParams = {
  minorityPct: 30,
  vocalPct: 60,
  fearPct: 50,
  mediaPct: 35,
  coveragePct: 65,
  network: 'neighbourhood',
  seed: 481,
};

export interface SpiralSummary {
  /** Share of agents who privately hold the minority opinion. */
  truePct: number;
  /** Share of audible voices that carry the minority opinion. */
  voicedPct: number;
  /** Mean minority share that agents perceive around them. */
  perceivedPct: number;
  silentPct: number;
  majoritySilentPct: number;
  minoritySilentPct: number;
}

export interface SpiralRun {
  /** 1 = privately holds the minority opinion. */
  minority: Uint8Array;
  /** 1 = always speaks. */
  vocal: Uint8Array;
  thresholds: Float32Array;
  neighbours: number[][];
  /** (steps + 1) * agents; 1 = speaking. */
  speaking: Uint8Array;
  /** (steps + 1) * agents; perceived minority share 0..1. */
  perceived: Float32Array;
  series: SpiralSummary[];
}

export function buildSocialNetwork(
  n: number,
  kind: SpiralNetwork,
  seed: number,
): number[][] {
  const rand = createPrng(seed + 101);
  const adjacency = Array.from({ length: n }, () => new Set<number>());
  const link = (a: number, b: number) => {
    if (a === b) return;
    adjacency[a].add(b);
    adjacency[b].add(a);
  };

  if (kind === 'neighbourhood') {
    // Watts–Strogatz ring: six neighbours each, 12% of ties rewired.
    for (let i = 0; i < n; i += 1) {
      for (let d = 1; d <= 3; d += 1) {
        const far = rand() < 0.12;
        link(i, far ? Math.floor(rand() * n) : (i + d) % n);
      }
    }
  } else if (kind === 'hubs') {
    // Barabási–Albert preferential attachment, m = 3.
    const stubs: number[] = [];
    for (let i = 0; i < 4; i += 1) {
      for (let j = i + 1; j < 4; j += 1) {
        link(i, j);
        stubs.push(i, j);
      }
    }
    for (let i = 4; i < n; i += 1) {
      const targets = new Set<number>();
      while (targets.size < 3) {
        targets.add(stubs[Math.floor(rand() * stubs.length)]);
      }
      for (const t of targets) {
        link(i, t);
        stubs.push(i, t);
      }
    }
  } else {
    const edges = n * 3;
    for (let e = 0; e < edges; e += 1) {
      link(Math.floor(rand() * n), Math.floor(rand() * n));
    }
  }

  // Nobody is left without neighbours.
  for (let i = 0; i < n; i += 1) {
    if (adjacency[i].size === 0) link(i, (i + 1 + Math.floor(rand() * (n - 1))) % n);
  }
  return adjacency.map((set) => [...set].sort((a, b) => a - b));
}

function summarise(
  minority: Uint8Array,
  speaking: Uint8Array,
  perceived: Float32Array,
): SpiralSummary {
  const n = minority.length;
  let minorityCount = 0;
  let voices = 0;
  let minorityVoices = 0;
  let perceivedSum = 0;
  for (let i = 0; i < n; i += 1) {
    minorityCount += minority[i];
    voices += speaking[i];
    minorityVoices += speaking[i] & minority[i];
    perceivedSum += perceived[i];
  }
  const majorityCount = n - minorityCount;
  const majorityVoices = voices - minorityVoices;
  const pct = (part: number, whole: number) => (whole > 0 ? (part / whole) * 100 : 0);
  return {
    truePct: pct(minorityCount, n),
    voicedPct: pct(minorityVoices, voices),
    perceivedPct: pct(perceivedSum, n),
    silentPct: pct(n - voices, n),
    majoritySilentPct: pct(majorityCount - majorityVoices, majorityCount),
    minoritySilentPct: pct(minorityCount - minorityVoices, minorityCount),
  };
}

/**
 * Each step, agents (in random order) estimate how common their own view is
 * from the voices they can hear plus the media climate, then speak only if that
 * estimate clears their personal threshold. Private opinions never change.
 */
export function runSpiral(
  params: SpiralParams,
  steps = SPIRAL_STEPS,
  n = SPIRAL_AGENTS,
): SpiralRun {
  const neighbours = buildSocialNetwork(n, params.network, params.seed);
  const rand = createPrng(params.seed + 2003);

  const order = shuffled(
    Array.from({ length: n }, (_, i) => i),
    rand,
  );
  const minorityCount = Math.round((clamp(params.minorityPct, 0, 100) / 100) * n);
  const vocalCount = Math.round((clamp(params.vocalPct, 0, 100) / 100) * minorityCount);
  const minority = new Uint8Array(n);
  const vocal = new Uint8Array(n);
  for (let i = 0; i < minorityCount; i += 1) {
    minority[order[i]] = 1;
    if (i < vocalCount) vocal[order[i]] = 1;
  }

  const thresholds = new Float32Array(n);
  for (let i = 0; i < n; i += 1) {
    thresholds[i] = clamp(params.fearPct / 100 + gaussian(rand) * 0.13, 0, 1);
  }

  const mediaWeight = clamp(params.mediaPct, 0, 100) / 100;
  const coverage = clamp(params.coveragePct, 0, 100) / 100;
  const state = new Uint8Array(n);
  // Everyone starts the conversation willing to talk.
  state.fill(1);

  const heardMinority = (i: number): number => {
    let voices = 0;
    let minorityVoices = 0;
    for (const j of neighbours[i]) {
      if (state[j] === 1) {
        voices += 1;
        minorityVoices += minority[j];
      }
    }
    // With no audible neighbour, the media climate is all that is left.
    const local = voices > 0 ? minorityVoices / voices : coverage;
    return (1 - mediaWeight) * local + mediaWeight * coverage;
  };

  const speaking = new Uint8Array((steps + 1) * n);
  const perceived = new Float32Array((steps + 1) * n);
  const series: SpiralSummary[] = [];
  const record = (step: number) => {
    const offset = step * n;
    for (let i = 0; i < n; i += 1) {
      speaking[offset + i] = state[i];
      perceived[offset + i] = heardMinority(i);
    }
    series.push(
      summarise(
        minority,
        speaking.subarray(offset, offset + n),
        perceived.subarray(offset, offset + n),
      ),
    );
  };

  record(0);
  for (let step = 1; step <= steps; step += 1) {
    // A fifth of the population reconsiders per step, so the spiral is visible.
    for (let k = 0; k < n * 0.2; k += 1) {
      const i = Math.floor(rand() * n);
      if (vocal[i] === 1) continue;
      const share = heardMinority(i);
      const support = minority[i] === 1 ? share : 1 - share;
      state[i] = support >= thresholds[i] ? 1 : 0;
    }
    record(step);
  }

  return { minority, vocal, thresholds, neighbours, speaking, perceived, series };
}
