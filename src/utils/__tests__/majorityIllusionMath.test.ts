import { describe, expect, it } from 'vitest';
import {
  EXP01_NETWORK,
  EXP01_SEED,
  EXP01_TOTAL_NODES,
  applyAssortativityRewiring,
  buildInvestigateNetwork,
  selectActiveNodesByStrategy,
  type NetworkNode,
} from '../../data/exp01Network';
import {
  computeInvestigateMetrics,
  type InvestigateScientificMetrics,
} from '../majorityIllusionMath';

function expectSimpleConnectedGraph(nodes: readonly NetworkNode[]) {
  expect(nodes).toHaveLength(EXP01_TOTAL_NODES);

  const undirectedEdges = new Set<string>();
  for (const node of nodes) {
    expect(node.degree).toBe(node.neighbors.length);
    expect(node.neighbors).not.toContain(node.id);
    expect(new Set(node.neighbors).size).toBe(node.neighbors.length);

    for (const neighborId of node.neighbors) {
      expect(nodes[neighborId]?.neighbors).toContain(node.id);
      const edgeKey = [node.id, neighborId].sort((a, b) => a - b).join('-');
      undirectedEdges.add(edgeKey);
    }
  }
  expect(undirectedEdges.size).toBe(
    nodes.reduce((sum, node) => sum + node.degree, 0) / 2,
  );

  const visited = new Set<number>([nodes[0].id]);
  const queue = [nodes[0].id];
  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    for (const neighborId of nodes[nodeId].neighbors) {
      if (!visited.has(neighborId)) {
        visited.add(neighborId);
        queue.push(neighborId);
      }
    }
  }
  expect(visited.size).toBe(nodes.length);
}

function makeNode(id: number, neighbors: number[]): NetworkNode {
  return {
    id,
    x: 0,
    y: 0,
    isActive: false,
    isHub: false,
    isCenterUser: false,
    degree: neighbors.length,
    neighbors,
  };
}

function makeStarNetwork(): NetworkNode[] {
  return [
    makeNode(0, [1, 2, 3, 4]),
    makeNode(1, [0]),
    makeNode(2, [0]),
    makeNode(3, [0]),
    makeNode(4, [0]),
  ];
}

function expectFiniteMetrics(metrics: InvestigateScientificMetrics) {
  for (const key of [
    'actualPrevalence',
    'actualPrevalencePct',
    'majorityIllusionRatePct',
    'meanLocalExposure',
    'localExposureBiasPct',
    'meanDegree',
    'meanNeighborDegree',
    'degreeActivityCorrelation',
    'degreeHeterogeneity',
    'degreeAssortativity',
  ] as const) {
    expect(Number.isFinite(metrics[key]), key).toBe(true);
  }
}

describe('Deterministic seeded topology (N = 100, m = 2)', () => {
  it('preserves the verified SEED-0481 graph and its simple, connected topology', () => {
    const graph = buildInvestigateNetwork('scale-free', EXP01_SEED);
    const repeatedGraph = buildInvestigateNetwork('scale-free', EXP01_SEED);

    expect(graph.nodes.map(({ id, degree, neighbors }) => [id, degree, neighbors]))
      .toEqual(
        repeatedGraph.nodes.map(({ id, degree, neighbors }) => [
          id,
          degree,
          neighbors,
        ]),
      );
    expect(graph.edges).toEqual(repeatedGraph.edges);
    expect(graph.nodes.map(({ id, degree, neighbors }) => [id, degree, neighbors]))
      .toEqual(
        EXP01_NETWORK.nodes.map(({ id, degree, neighbors }) => [
          id,
          degree,
          neighbors,
        ]),
      );
    expectSimpleConnectedGraph(graph.nodes);
  });

  it('generates two preferential-attachment edges per added node for other seeds', () => {
    const graph = buildInvestigateNetwork('scale-free', EXP01_SEED + 1);
    const repeatedGraph = buildInvestigateNetwork('scale-free', EXP01_SEED + 1);

    expect(graph.edges).toHaveLength(6 + (EXP01_TOTAL_NODES - 4) * 2);
    expect(graph.nodes.map(({ id, degree, neighbors }) => [id, degree, neighbors]))
      .toEqual(
        repeatedGraph.nodes.map(({ id, degree, neighbors }) => [
          id,
          degree,
          neighbors,
        ]),
      );
    expectSimpleConnectedGraph(graph.nodes);
  });
});

describe('Strict local-majority threshold (> 0.5)', () => {
  it('does not count an exact tie and counts exposure strictly above one half', () => {
    const nodes = makeStarNetwork();

    const tieMetrics = computeInvestigateMetrics(
      nodes,
      new Set([1, 2]),
    );
    const majorityMetrics = computeInvestigateMetrics(
      nodes,
      new Set([1, 2, 3]),
    );

    expect(tieMetrics.majorityIllusionRatePct).toBe(0);
    expect(tieMetrics.localMajorityIds.has(0)).toBe(false);
    expect(majorityMetrics.majorityIllusionRatePct).toBe(20);
    expect(majorityMetrics.localMajorityIds.has(0)).toBe(true);
  });
});

describe('SEED-0481 core scientific metrics', () => {
  it('reproduces the 10% Hubs prevalence, majority illusion, and friendship paradox', () => {
    const graph = buildInvestigateNetwork('scale-free', EXP01_SEED);
    const activeNodeIds = selectActiveNodesByStrategy({
      nodes: graph.nodes,
      topology: 'scale-free',
      seed: EXP01_SEED,
      strategy: 'hubs',
      targetCount: 10,
    });
    const metrics = computeInvestigateMetrics(graph.nodes, activeNodeIds);

    expect(metrics.actualPrevalence).toBe(0.1);
    expect(metrics.actualPrevalencePct).toBe(10);
    expect(metrics.majorityIllusionRatePct).toBe(68);
    expect(metrics.localExposureBiasPct / 100).toBeGreaterThan(0.35);
    expect(Number(metrics.meanDegree.toFixed(1))).toBe(4.8);
    expect(Number(metrics.meanNeighborDegree.toFixed(1))).toBe(10.7);
    expect(metrics.meanNeighborDegree).toBeGreaterThan(metrics.meanDegree);
  });
});

describe('Maslov–Sneppen assortativity rewiring invariants', () => {
  it('preserves each degree and CV_k while shifting assortativity as requested', () => {
    const graph = buildInvestigateNetwork('scale-free', EXP01_SEED);
    const defaultGraph = applyAssortativityRewiring(graph, 'default', EXP01_SEED);
    const disassortativeGraph = applyAssortativityRewiring(
      graph,
      'disassortative',
      EXP01_SEED,
    );
    const assortativeGraph = applyAssortativityRewiring(
      graph,
      'assortative',
      EXP01_SEED,
    );
    const defaultMetrics = computeInvestigateMetrics(defaultGraph.nodes, new Set());
    const disassortativeMetrics = computeInvestigateMetrics(
      disassortativeGraph.nodes,
      new Set(),
    );
    const assortativeMetrics = computeInvestigateMetrics(
      assortativeGraph.nodes,
      new Set(),
    );
    const degrees = graph.nodes.map((node) => node.degree);

    expect(disassortativeGraph.nodes.map((node) => node.degree)).toEqual(degrees);
    expect(assortativeGraph.nodes.map((node) => node.degree)).toEqual(degrees);
    expect(disassortativeMetrics.degreeHeterogeneity).toBe(
      defaultMetrics.degreeHeterogeneity,
    );
    expect(assortativeMetrics.degreeHeterogeneity).toBe(
      defaultMetrics.degreeHeterogeneity,
    );
    expect(disassortativeMetrics.degreeAssortativity).toBeLessThan(
      assortativeMetrics.degreeAssortativity,
    );
  });
});

describe('Edge-case guardrails (isolated nodes and zero variance)', () => {
  it('keeps all scientific metrics finite for isolated, all-inactive, and all-active graphs', () => {
    const isolatedNodes = [makeNode(0, [])];
    const pairedNodes = [makeNode(0, [1]), makeNode(1, [0])];

    for (const [nodes, activeNodeIds] of [
      [isolatedNodes, new Set<number>()],
      [isolatedNodes, new Set<number>([0])],
      [pairedNodes, new Set<number>()],
      [pairedNodes, new Set<number>([0, 1])],
    ] as const) {
      expectFiniteMetrics(computeInvestigateMetrics(nodes, activeNodeIds));
    }
  });
});
