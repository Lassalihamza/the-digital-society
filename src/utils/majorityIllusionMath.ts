import type { NetworkNode } from '../data/exp01Network';

export interface NodeExposureStats {
  nodeId: number;
  degree: number;
  activeNeighbors: number;
  ratio: number;
  pct: number;
  hasLocalMajority: boolean;
}

export interface NetworkSummaryMetrics {
  totalNodes: number;
  activeCount: number;
  actualPrevalencePct: number;
  localMajorityCount: number;
  localMajorityPct: number;
  localMajorityIds: Set<number>;
}

/**
 * Exact integer check for strict local majority (> 50% active neighbors).
 * Guards against division by zero when degree === 0.
 */
export function isStrictLocalMajority(
  degree: number,
  activeNeighbors: number,
): boolean {
  if (degree <= 0) return false;
  return 2 * activeNeighbors > degree;
}

export function computeNodeExposureStats(
  node: NetworkNode,
  activeNodeIds: ReadonlySet<number>,
): NodeExposureStats {
  const degree = node.neighbors.length;
  if (degree === 0) {
    return {
      nodeId: node.id,
      degree: 0,
      activeNeighbors: 0,
      ratio: 0,
      pct: 0,
      hasLocalMajority: false,
    };
  }

  let activeNeighbors = 0;
  for (const neighborId of node.neighbors) {
    if (activeNodeIds.has(neighborId)) {
      activeNeighbors += 1;
    }
  }

  const ratio = activeNeighbors / degree;
  const pct = Math.round(ratio * 100);

  return {
    nodeId: node.id,
    degree,
    activeNeighbors,
    ratio,
    pct,
    hasLocalMajority: isStrictLocalMajority(degree, activeNeighbors),
  };
}

export function computeNetworkSummaryMetrics(
  nodes: readonly NetworkNode[],
  activeNodeIds: ReadonlySet<number>,
): NetworkSummaryMetrics {
  const totalNodes = nodes.length;
  const activeCount = activeNodeIds.size;
  const actualPrevalencePct =
    totalNodes > 0 ? Math.round((activeCount / totalNodes) * 100) : 0;

  const localMajorityIds = new Set<number>();
  for (const node of nodes) {
    const degree = node.neighbors.length;
    if (degree === 0) continue;
    let activeNeighbors = 0;
    for (const neighborId of node.neighbors) {
      if (activeNodeIds.has(neighborId)) {
        activeNeighbors += 1;
      }
    }
    if (isStrictLocalMajority(degree, activeNeighbors)) {
      localMajorityIds.add(node.id);
    }
  }

  const localMajorityCount = localMajorityIds.size;
  const localMajorityPct =
    totalNodes > 0 ? Math.round((localMajorityCount / totalNodes) * 100) : 0;

  return {
    totalNodes,
    activeCount,
    actualPrevalencePct,
    localMajorityCount,
    localMajorityPct,
    localMajorityIds,
  };
}

export function computeExposureSnippetBars(
  degree: number,
  activeNeighbors: number,
  totalBars: number = 5,
): number {
  if (degree <= 0) return 0;
  const count = Math.round((activeNeighbors / degree) * totalBars);
  return Math.min(totalBars, Math.max(0, count));
}

export function computeNodeRadius(degree: number): number {
  const raw = 4.5 + 0.42 * degree;
  return Math.min(15.5, Math.max(5.5, Number(raw.toFixed(2))));
}

export interface InvestigateScientificMetrics {
  totalNodes: number;
  activeCount: number;
  actualPrevalence: number;
  actualPrevalencePct: number;
  majorityIllusionCount: number;
  majorityIllusionRatePct: number;
  meanLocalExposure: number;
  localExposureBiasPct: number;
  signedLocalExposureBias: string;
  meanDegree: number;
  meanNeighborDegree: number;
  degreeActivityCorrelation: number;
  degreeHeterogeneity: number;
  degreeAssortativity: number;
  localMajorityIds: Set<number>;
}

/**
 * Computes all scientific metrics and structural causal drivers for Stage 03 (INVESTIGATE)
 * with explicit zero-variance and zero-degree safeguards to prevent NaN or Infinity.
 */
export function computeInvestigateMetrics(
  nodes: readonly NetworkNode[],
  activeNodeIds: ReadonlySet<number>,
): InvestigateScientificMetrics {
  const totalNodes = nodes.length;
  if (totalNodes === 0) {
    return {
      totalNodes: 0,
      activeCount: 0,
      actualPrevalence: 0,
      actualPrevalencePct: 0,
      majorityIllusionCount: 0,
      majorityIllusionRatePct: 0,
      meanLocalExposure: 0,
      localExposureBiasPct: 0,
      signedLocalExposureBias: '0.0%',
      meanDegree: 0,
      meanNeighborDegree: 0,
      degreeActivityCorrelation: 0,
      degreeHeterogeneity: 0,
      degreeAssortativity: 0,
      localMajorityIds: new Set<number>(),
    };
  }

  let activeCount = 0;
  let totalDegreeSum = 0;
  for (const node of nodes) {
    if (activeNodeIds.has(node.id)) {
      activeCount += 1;
    }
    totalDegreeSum += node.neighbors.length;
  }

  const actualPrevalence = activeCount / totalNodes;
  const actualPrevalencePct = actualPrevalence * 100;
  const meanDegree = totalDegreeSum / totalNodes;

  const localMajorityIds = new Set<number>();
  let positiveDegreeCount = 0;
  let localExposureSum = 0;
  let neighborMeanDegreeSum = 0;

  // Pearson correlation rho_{k,x} and degree heterogeneity CV_k accumulators
  let degVarSum = 0;
  let actVarSum = 0;
  let covKXSum = 0;

  // Newman assortativity r over all directed edge stubs (M = 2|E|)
  let stubCount = 0;
  let stubProdSum = 0;
  let stubHalfSum = 0;
  let stubHalfSqSum = 0;

  for (const node of nodes) {
    const k = node.neighbors.length;
    const x = activeNodeIds.has(node.id) ? 1 : 0;
    const dk = k - meanDegree;
    const dx = x - actualPrevalence;

    degVarSum += dk * dk;
    actVarSum += dx * dx;
    covKXSum += dk * dx;

    if (k <= 0) continue;

    positiveDegreeCount += 1;
    let activeNeighbors = 0;
    let neighborDegreeSum = 0;

    for (const neighborId of node.neighbors) {
      const nbDeg = nodes[neighborId]?.neighbors.length ?? 0;
      if (activeNodeIds.has(neighborId)) {
        activeNeighbors += 1;
      }
      neighborDegreeSum += nbDeg;

      stubCount += 1;
      stubProdSum += k * nbDeg;
      stubHalfSum += (k + nbDeg) / 2;
      stubHalfSqSum += (k * k + nbDeg * nbDeg) / 2;
    }

    if (isStrictLocalMajority(k, activeNeighbors)) {
      localMajorityIds.add(node.id);
    }

    localExposureSum += activeNeighbors / k;
    neighborMeanDegreeSum += neighborDegreeSum / k;
  }

  const majorityIllusionCount = localMajorityIds.size;
  const majorityIllusionRatePct = (majorityIllusionCount / totalNodes) * 100;

  const meanLocalExposure =
    positiveDegreeCount > 0 ? localExposureSum / positiveDegreeCount : 0;
  const localExposureBiasPct = (meanLocalExposure - actualPrevalence) * 100;

  const roundedBias = Number(localExposureBiasPct.toFixed(1));
  const signedLocalExposureBias =
    roundedBias > 0
      ? `+${roundedBias.toFixed(1)}%`
      : roundedBias < 0
        ? `${roundedBias.toFixed(1)}%`
        : '0.0%';

  const meanNeighborDegree =
    positiveDegreeCount > 0 ? neighborMeanDegreeSum / positiveDegreeCount : 0;

  const pearsonDenom = Math.sqrt(degVarSum) * Math.sqrt(actVarSum);
  const degreeActivityCorrelation =
    pearsonDenom < 1e-9 ? 0 : Math.min(1, Math.max(-1, covKXSum / pearsonDenom));

  const degreeStd = Math.sqrt(degVarSum / totalNodes);
  const degreeHeterogeneity = meanDegree > 0 ? degreeStd / meanDegree : 0;

  let degreeAssortativity = 0;
  if (stubCount > 0) {
    const meanProd = stubProdSum / stubCount;
    const meanHalf = stubHalfSum / stubCount;
    const meanHalfSq = stubHalfSqSum / stubCount;
    const assortDenom = meanHalfSq - meanHalf * meanHalf;
    if (Math.abs(assortDenom) >= 1e-9) {
      const rawR = (meanProd - meanHalf * meanHalf) / assortDenom;
      degreeAssortativity = Math.min(1, Math.max(-1, rawR));
    }
  }

  return {
    totalNodes,
    activeCount,
    actualPrevalence,
    actualPrevalencePct,
    majorityIllusionCount,
    majorityIllusionRatePct,
    meanLocalExposure,
    localExposureBiasPct,
    signedLocalExposureBias,
    meanDegree,
    meanNeighborDegree,
    degreeActivityCorrelation,
    degreeHeterogeneity,
    degreeAssortativity,
    localMajorityIds,
  };
}

export function formatSeed4(seed: number): string {
  const clamped = Math.min(9999, Math.max(0, Math.round(Number.isFinite(seed) ? seed : 481)));
  return String(clamped).padStart(4, '0');
}

export interface DistortionCurvePoint {
  prevalencePct: number;
  hubsMirPct: number;
  randomMeanPct: number;
  randomLowPct: number;
  randomHighPct: number;
}

function createSweepPrng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function computeMirPctFast(
  nodes: readonly NetworkNode[],
  activeSet: ReadonlySet<number>,
): number {
  const n = nodes.length;
  if (n === 0) return 0;
  let majorityCount = 0;
  for (const node of nodes) {
    const k = node.neighbors.length;
    if (k <= 0) continue;
    let act = 0;
    for (const nb of node.neighbors) {
      if (activeSet.has(nb)) act += 1;
    }
    if (2 * act > k) {
      majorityCount += 1;
    }
  }
  return (majorityCount / n) * 100;
}

/**
 * Computes the Live Distortion Curve across p in {5, 10, 15, 20, 25, 30, 35}
 * on the CURRENT graph (topology, seed, and assortativity rewiring):
 * - Hubs line: exact MIR targeting highest-degree nodes
 * - Random baseline: 40 seeded Monte Carlo trials per prevalence step (mean +/- 1 sigma clamped [0, 100])
 */
export function computeDistortionCurve(
  nodes: readonly NetworkNode[],
  seed: number,
  trialsPerStep: number = 40,
): DistortionCurvePoint[] {
  const steps = [5, 10, 15, 20, 25, 30, 35];
  const n = nodes.length;
  if (n === 0) {
    return steps.map((p) => ({
      prevalencePct: p,
      hubsMirPct: 0,
      randomMeanPct: 0,
      randomLowPct: 0,
      randomHighPct: 0,
    }));
  }

  const sortedByDegree = [...nodes].sort(
    (a, b) => b.degree - a.degree || a.id - b.id,
  );
  const baseIds = nodes.map((node) => node.id);

  return steps.map((p) => {
    const kCount = Math.min(n, Math.max(0, Math.round((p / 100) * n)));
    const hubsSet = new Set<number>(
      sortedByDegree.slice(0, kCount).map((node) => node.id),
    );
    const hubsMirPct = computeMirPctFast(nodes, hubsSet);

    const trialMirs: number[] = [];
    const rand = createSweepPrng(seed * 131 + p * 37 + 19);
    const pool = [...baseIds];

    for (let t = 0; t < trialsPerStep; t += 1) {
      for (let i = 0; i < kCount; i += 1) {
        const j = i + Math.floor(rand() * (n - i));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const randSet = new Set<number>(pool.slice(0, kCount));
      trialMirs.push(computeMirPctFast(nodes, randSet));
    }

    const mean =
      trialMirs.reduce((acc, v) => acc + v, 0) / trialMirs.length;
    const variance =
      trialMirs.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) /
      trialMirs.length;
    const std = Math.sqrt(variance);

    return {
      prevalencePct: p,
      hubsMirPct: Number(hubsMirPct.toFixed(1)),
      randomMeanPct: Number(mean.toFixed(1)),
      randomLowPct: Number(Math.max(0, mean - std).toFixed(1)),
      randomHighPct: Number(Math.min(100, mean + std).toFixed(1)),
    };
  });
}

export interface ExposureHistogramBin {
  id: string;
  label: string;
  isMajorityBin: boolean;
  count: number;
  nodeIds: number[];
}

/**
 * Buckets all nodes into 5 exact non-overlapping local exposure bins:
 * 0-20%, 20-40%, 40-50% (inactive <= 50%), >50-80%, 80-100% (local majority > 50%).
 */
export function computeLocalExposureHistogram(
  nodes: readonly NetworkNode[],
  activeNodeIds: ReadonlySet<number>,
): ExposureHistogramBin[] {
  const bins: ExposureHistogramBin[] = [
    { id: 'b0', label: '0–20%', isMajorityBin: false, count: 0, nodeIds: [] },
    { id: 'b1', label: '20–40%', isMajorityBin: false, count: 0, nodeIds: [] },
    { id: 'b2', label: '40–50%', isMajorityBin: false, count: 0, nodeIds: [] },
    { id: 'b3', label: '>50–80%', isMajorityBin: true, count: 0, nodeIds: [] },
    { id: 'b4', label: '80–100%', isMajorityBin: true, count: 0, nodeIds: [] },
  ];

  for (const node of nodes) {
    const k = node.neighbors.length;
    let ratio = 0;
    if (k > 0) {
      let activeNeighbors = 0;
      for (const nb of node.neighbors) {
        if (activeNodeIds.has(nb)) activeNeighbors += 1;
      }
      ratio = activeNeighbors / k;
    }

    let binIdx = 0;
    if (ratio <= 0.2) {
      binIdx = 0;
    } else if (ratio <= 0.4) {
      binIdx = 1;
    } else if (ratio <= 0.5) {
      binIdx = 2;
    } else if (ratio <= 0.8) {
      binIdx = 3;
    } else {
      binIdx = 4;
    }

    bins[binIdx].count += 1;
    bins[binIdx].nodeIds.push(node.id);
  }

  return bins;
}
