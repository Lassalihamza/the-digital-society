export interface NetworkNode {
  id: number;
  x: number;
  y: number;
  isActive: boolean;
  isHub: boolean;
  isCenterUser: boolean;
  degree: number;
  neighbors: number[];
}

export interface NetworkEdge {
  id: string;
  source: number;
  target: number;
}

export interface Exp01NetworkGraph {
  seed: number;
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  actualPrevalencePct: number;
  centerLocalExposurePct: number;
  localMajorityNodeIds: Set<number>;
}

export const EXP01_SEED = 481;
export const EXP01_TOTAL_NODES = 100;
export const EXP01_ACTUAL_PREVALENCE_PCT = 10;
export const EXP01_DEFAULT_POV_NODE_ID = 42;
export const EXP01_MAX_CHALLENGE_VOICES = 10;

export const HUB_IDS: readonly number[] = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11];
export const RANDOM_10_IDS: readonly number[] = [14, 23, 31, 39, 48, 56, 63, 74, 85, 92];

/**
 * Deterministic Mulberry32 PRNG for reproducible network generation.
 */
function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Pure check for whether node i perceives a strict local majority (> 50%)
 * of active neighbors. Guards against division by zero when degree is 0.
 */
export function hasLocalMajority(
  node: Pick<NetworkNode, 'degree' | 'neighbors'>,
  nodesById: readonly NetworkNode[],
): boolean {
  if (node.degree <= 0 || node.neighbors.length === 0) {
    return false;
  }
  let activeCount = 0;
  for (const neighborId of node.neighbors) {
    if (nodesById[neighborId]?.isActive) {
      activeCount += 1;
    }
  }
  return 2 * activeCount > node.degree;
}

/**
 * Computes estimation gap (G - 10) formatted with explicit sign for positive values.
 */
export function formatEstimationGap(
  userGuess: number,
  actualPct = EXP01_ACTUAL_PREVALENCE_PCT,
): string {
  const clampedGuess = Math.round(clamp(userGuess, 0, 100));
  const delta = Math.round(clampedGuess - actualPct);
  if (delta > 0) return `+${delta}%`;
  return `${delta}%`;
}

export function buildExp01Network(seed: number = EXP01_SEED): Exp01NetworkGraph {
  const rand = createMulberry32(seed);

  const hubSet = new Set<number>(HUB_IDS);
  const randomSet = new Set<number>(RANDOM_10_IDS);

  const coords: Array<{ x: number; y: number }> = new Array(EXP01_TOTAL_NODES);

  // Node 0 ("You") at exact center
  coords[0] = { x: 0.5, y: 0.5 };

  // Immediate circle neighbors {1..6} evenly spaced at radius 0.13
  // Angles arranged so Node 6 (inactive) sits at 4 o'clock (+30 deg)
  const ringAnglesDeg = [-90, -30, 90, 150, -150, 30];
  for (let idx = 0; idx < 6; idx += 1) {
    const nodeId = idx + 1;
    const rad = (ringAnglesDeg[idx] * Math.PI) / 180;
    coords[nodeId] = {
      x: 0.5 + 0.13 * Math.cos(rad),
      y: 0.5 + 0.13 * Math.sin(rad),
    };
  }

  // Outer active hubs {7..11} placed symmetrically in middle-outer ring
  for (let i = 0; i < 5; i += 1) {
    const nodeId = 7 + i;
    const angle = ((-72 + i * 72 + (rand() - 0.5) * 18) * Math.PI) / 180;
    const radius = 0.27 + rand() * 0.06;
    coords[nodeId] = {
      x: clamp(0.5 + radius * Math.cos(angle), 0.12, 0.88),
      y: clamp(0.5 + radius * Math.sin(angle), 0.12, 0.88),
    };
  }

  // Peripheral nodes {12..99} distributed via golden angle outside center ring
  for (let id = 12; id < EXP01_TOTAL_NODES; id += 1) {
    const goldenAngle = (id - 12) * 2.399963229728653;
    const t = (id - 12) / 88;
    const radius = 0.21 + 0.21 * Math.sqrt(t) + (rand() - 0.5) * 0.025;
    coords[id] = {
      x: clamp(0.5 + radius * Math.cos(goldenAngle), 0.08, 0.92),
      y: clamp(0.5 + radius * Math.sin(goldenAngle), 0.08, 0.92),
    };
  }

  // Place Node 42 and Node 43 in a prominent, clear upper-right cluster area for POV inspection
  coords[42] = { x: 0.77, y: 0.44 };
  coords[43] = { x: 0.85, y: 0.52 };

  // Build undirected adjacency sets
  const adj: Array<Set<number>> = Array.from(
    { length: EXP01_TOTAL_NODES },
    () => new Set<number>(),
  );

  const addEdge = (a: number, b: number) => {
    if (a === b) return;
    adj[a].add(b);
    adj[b].add(a);
  };

  // Node 0 connects ONLY to {1, 2, 3, 4, 5, 6} -> exact degree 6
  for (let n = 1; n <= 6; n += 1) {
    addEdge(0, n);
  }

  // Node 42 ("USER #42"): exact degree k_42 = 5 -> 4 hubs [1, 2, 7, 8] + 1 non-hub [43]
  addEdge(42, 1);
  addEdge(42, 2);
  addEdge(42, 7);
  addEdge(42, 8);
  addEdge(42, 43);

  // Build list of remaining peripheral nodes excluding {42, 43}
  const regularPeriphery = Array.from({ length: 88 }, (_, i) => i + 12).filter(
    (id) => id !== 42 && id !== 43,
  );

  // Shuffle deterministically
  for (let i = regularPeriphery.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [regularPeriphery[i], regularPeriphery[j]] = [
      regularPeriphery[j],
      regularPeriphery[i],
    ];
  }

  // Assign deterministic degrees (3..5) to peripheral nodes
  // Partition periphery so ~64 nodes receive 2+ hub connections (degree 3 or 4)
  // yielding 64%–72% local majority exposure under HUB_IDS, while RANDOM_10_IDS stays low (2%–6%).
  const targetDegrees = new Array<number>(EXP01_TOTAL_NODES).fill(3);
  for (let i = 0; i < regularPeriphery.length; i += 1) {
    const id = regularPeriphery[i];
    if (i < 58) {
      targetDegrees[id] = 3;
    } else if (i < 74) {
      targetDegrees[id] = 4;
    } else {
      targetDegrees[id] = 5;
    }
  }
  targetDegrees[43] = 3;

  // Give Node 6 (inactive neighbor of Node 0) degree 3 by linking to 2 non-hubs (excluding Node 42)
  const nearInactiveFor6 = regularPeriphery
    .filter((id) => !randomSet.has(id))
    .sort((a, b) => {
      const da = Math.hypot(coords[a].x - coords[6].x, coords[a].y - coords[6].y);
      const db = Math.hypot(coords[b].x - coords[6].x, coords[b].y - coords[6].y);
      return da - db;
    });
  addEdge(6, nearInactiveFor6[0]);
  addEdge(6, nearInactiveFor6[1]);

  // Give hubs a balanced target degree budget (16..20)
  const hubMaxDegree: Record<number, number> = {
    1: 18,
    2: 19,
    3: 17,
    4: 17,
    5: 18,
    7: 19,
    8: 19,
    9: 18,
    10: 17,
    11: 18,
  };

  // Connect first 66 regular peripheral nodes to 2-3 hubs (strictly achieving >50% active neighbors in Hubs mode)
  // while keeping the remaining ~20 nodes connected to at most 0-1 hub.
  const hubsOrdered = [...HUB_IDS];
  let hubRot = 0;

  for (let idx = 0; idx < regularPeriphery.length; idx += 1) {
    const pid = regularPeriphery[idx];
    const desiredHubLinks =
      idx < 58 ? 2 : idx < 66 ? (targetDegrees[pid] === 4 ? 3 : 2) : idx < 74 ? 1 : 0;

    let added = 0;
    let tries = 0;
    while (added < desiredHubLinks && tries < hubsOrdered.length * 2) {
      const candidateHub = hubsOrdered[(hubRot + tries) % hubsOrdered.length];
      tries += 1;
      if (
        !adj[pid].has(candidateHub) &&
        adj[candidateHub].size < hubMaxDegree[candidateHub]
      ) {
        addEdge(pid, candidateHub);
        added += 1;
      }
    }
    hubRot = (hubRot + 3) % hubsOrdered.length;
  }

  // Wire 4 non-random degree-3 nodes (from the low-hub tier) to 2 RANDOM_10_IDS nodes
  // so Random 10% distribution yields realistic 4% (within 2%–6%) local majority exposure.
  const randomSeededWitnesses = regularPeriphery
    .slice(74)
    .filter((id) => !randomSet.has(id))
    .slice(0, 4);
  for (let w = 0; w < randomSeededWitnesses.length; w += 1) {
    const witness = randomSeededWitnesses[w];
    targetDegrees[witness] = 3;
    const r1 = RANDOM_10_IDS[(w * 2) % RANDOM_10_IDS.length];
    const r2 = RANDOM_10_IDS[(w * 2 + 1) % RANDOM_10_IDS.length];
    addEdge(witness, r1);
    addEdge(witness, r2);
  }

  // Also ensure Node 43 connects ONLY to non-hubs so Node 42 has exact 4 active hubs + 1 inactive neighbor in Hubs mode
  // Fill remaining peripheral-to-peripheral edges (avoiding Node 0, Node 6, Node 42, and avoiding clustering RANDOM_10_IDS together)
  const allPeripheryWith43 = [...regularPeriphery, 43];
  for (const id of allPeripheryWith43) {
    if (adj[id].size >= targetDegrees[id]) continue;
    const candidates = allPeripheryWith43
      .filter(
        (other) =>
          other !== id &&
          !adj[id].has(other) &&
          adj[other].size < targetDegrees[other] &&
          !(randomSet.has(id) && randomSet.has(other)),
      )
      .sort((a, b) => {
        const da = Math.hypot(coords[a].x - coords[id].x, coords[a].y - coords[id].y);
        const db = Math.hypot(coords[b].x - coords[id].x, coords[b].y - coords[id].y);
        return da - db;
      });

    for (const other of candidates) {
      if (adj[id].size >= targetDegrees[id]) break;
      addEdge(id, other);
    }
  }

  // Guarantee minimum degree 3 for every peripheral node
  for (const id of allPeripheryWith43) {
    if (adj[id].size >= 3) continue;
    const fallback = allPeripheryWith43
      .filter(
        (other) =>
          other !== id &&
          !adj[id].has(other) &&
          adj[other].size < 5 &&
          !(randomSet.has(id) && randomSet.has(other)),
      )
      .sort((a, b) => {
        const da = Math.hypot(coords[a].x - coords[id].x, coords[a].y - coords[id].y);
        const db = Math.hypot(coords[b].x - coords[id].x, coords[b].y - coords[id].y);
        return da - db;
      });

    for (const other of fallback) {
      if (adj[id].size >= 3) break;
      addEdge(id, other);
    }
  }

  // Top up any hub below degree 14 with spare peripheral connections from the 66-86 low-hub tier
  for (const hubId of HUB_IDS) {
    if (adj[hubId].size >= 15) continue;
    for (let i = 66; i < regularPeriphery.length; i += 1) {
      if (adj[hubId].size >= 15) break;
      const pid = regularPeriphery[i];
      if (!adj[hubId].has(pid) && adj[pid].size < 5) {
        addEdge(hubId, pid);
      }
    }
  }

  // Add subtle deterministic hub-to-hub edges (excluding Node 0 & Node 42) so hubs sit at ~16..20 degree
  for (let i = 0; i < HUB_IDS.length; i += 1) {
    const h1 = HUB_IDS[i];
    const h2 = HUB_IDS[(i + 1) % HUB_IDS.length];
    if (adj[h1].size < 20 && adj[h2].size < 20) {
      addEdge(h1, h2);
    }
  }

  // Run 250 deterministic force-directed ticks for {7..99} (preserving Node 0 & {1..6} exact inner circle)
  for (let tick = 0; tick < 250; tick += 1) {
    const fx = new Array<number>(EXP01_TOTAL_NODES).fill(0);
    const fy = new Array<number>(EXP01_TOTAL_NODES).fill(0);

    // Pairwise repulsion across all nodes
    for (let i = 7; i < EXP01_TOTAL_NODES; i += 1) {
      for (let j = 0; j < EXP01_TOTAL_NODES; j += 1) {
        if (i === j) continue;
        const dx = coords[i].x - coords[j].x;
        const dy = coords[i].y - coords[j].y;
        const distSq = dx * dx + dy * dy + 0.0004;
        const dist = Math.sqrt(distSq);
        const minSpacing = hubSet.has(i) || hubSet.has(j) ? 0.088 : 0.062;
        if (dist < minSpacing) {
          const rep = ((minSpacing - dist) / minSpacing) * 0.018;
          fx[i] += (dx / dist) * rep;
          fy[i] += (dy / dist) * rep;
        } else {
          const rep = 0.000018 / distSq;
          fx[i] += (dx / dist) * rep;
          fy[i] += (dy / dist) * rep;
        }
      }
    }

    // Gentle spring attraction along edges (excluding hubs 1..5 pulling peripheral nodes inside center circle)
    for (let i = 7; i < EXP01_TOTAL_NODES; i += 1) {
      for (const j of adj[i]) {
        const dx = coords[j].x - coords[i].x;
        const dy = coords[j].y - coords[i].y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const ideal = hubSet.has(j) || hubSet.has(i) ? 0.22 : 0.11;
        const pull = (dist - ideal) * 0.012;
        fx[i] += (dx / dist) * pull;
        fy[i] += (dy / dist) * pull;
      }
    }

    // Gentle centering pull + smooth elliptical containment toward (0.50, 0.50)
    // Prevents peripheral nodes from lining up in straight vertical/horizontal edge columns
    const softRx = 0.35;
    const softRy = 0.34;
    const maxRx = 0.43;
    const maxRy = 0.42;

    for (let i = 7; i < EXP01_TOTAL_NODES; i += 1) {
      const dxCenter = coords[i].x - 0.5;
      const dyCenter = coords[i].y - 0.5;

      // Baseline centering gravity toward (0.50, 0.50)
      fx[i] += -dxCenter * 0.0055;
      fy[i] += -dyCenter * 0.0055;

      // Smooth progressive elliptical containment force outside soft boundary
      const softNorm = Math.hypot(dxCenter / softRx, dyCenter / softRy);
      if (softNorm > 1) {
        const excess = softNorm - 1;
        const containStrength = 0.022 * excess * (1 + excess);
        fx[i] += -(dxCenter / (softRx * softNorm)) * containStrength;
        fy[i] += -(dyCenter / (softRy * softNorm)) * containStrength;
      }

      coords[i].x += clamp(fx[i], -0.012, 0.012);
      coords[i].y += clamp(fy[i], -0.012, 0.012);

      // Keep outer nodes {7..99} outside Node 0's immediate circle (r >= 0.19)
      const cx = coords[i].x - 0.5;
      const cy = coords[i].y - 0.5;
      const centerDist = Math.hypot(cx, cy);
      if (centerDist < 0.19 && centerDist > 0) {
        coords[i].x = 0.5 + (cx / centerDist) * 0.19;
        coords[i].y = 0.5 + (cy / centerDist) * 0.19;
      }

      // Smooth elliptical outer cap (replaces hard rectangular x/y clamping)
      const ox = coords[i].x - 0.5;
      const oy = coords[i].y - 0.5;
      const ellipDist = Math.hypot(ox / maxRx, oy / maxRy);
      if (ellipDist > 1) {
        coords[i].x = 0.5 + ox / ellipDist;
        coords[i].y = 0.5 + oy / ellipDist;
      }
    }
  }

  const nodes: NetworkNode[] = coords.map((pos, id) => {
    const neighbors = Array.from(adj[id]).sort((a, b) => a - b);
    return {
      id,
      x: Number(pos.x.toFixed(4)),
      y: Number(pos.y.toFixed(4)),
      isActive: hubSet.has(id),
      isHub: hubSet.has(id),
      isCenterUser: id === 0,
      degree: neighbors.length,
      neighbors,
    };
  });

  const edges: NetworkEdge[] = [];
  for (let u = 0; u < EXP01_TOTAL_NODES; u += 1) {
    for (const v of nodes[u].neighbors) {
      if (u < v) {
        edges.push({ id: `${u}-${v}`, source: u, target: v });
      }
    }
  }

  const activeCount = nodes.filter((n) => n.isActive).length;
  const actualPrevalencePct = Math.round((activeCount / nodes.length) * 100);

  const centerNode = nodes[0];
  const centerActiveNeighbors = centerNode.neighbors.filter(
    (nid) => nodes[nid].isActive,
  ).length;
  const centerLocalExposurePct =
    centerNode.degree > 0
      ? Math.round((centerActiveNeighbors / centerNode.degree) * 100)
      : 0;

  const localMajorityNodeIds = new Set<number>();
  for (const node of nodes) {
    if (!node.isActive && hasLocalMajority(node, nodes)) {
      localMajorityNodeIds.add(node.id);
    }
  }

  return {
    seed,
    nodes,
    edges,
    actualPrevalencePct,
    centerLocalExposurePct,
    localMajorityNodeIds,
  };
}

export const EXP01_NETWORK: Exp01NetworkGraph = buildExp01Network(EXP01_SEED);

export type NetworkTopology = 'scale-free' | 'erdos-renyi';
export type ActivationStrategy = 'hubs' | 'random' | 'peripheral' | 'manual';
export type AssortativityMode = 'disassortative' | 'default' | 'assortative';

/**
 * Shared 250-tick deterministic force layout with smooth elliptical containment
 * toward (0.50, 0.50) for arbitrary undirected simple graphs.
 */
function runEllipticalForceLayout(
  coords: Array<{ x: number; y: number }>,
  adj: ReadonlyArray<ReadonlySet<number>>,
): void {
  const count = coords.length;
  const degrees = adj.map((s) => s.size);
  const softRx = 0.35;
  const softRy = 0.34;
  const maxRx = 0.43;
  const maxRy = 0.42;

  for (let tick = 0; tick < 250; tick += 1) {
    const fx = new Array<number>(count).fill(0);
    const fy = new Array<number>(count).fill(0);

    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        const dx = coords[i].x - coords[j].x;
        const dy = coords[i].y - coords[j].y;
        const distSq = dx * dx + dy * dy + 0.0004;
        const dist = Math.sqrt(distSq);
        const minSpacing =
          degrees[i] >= 11 || degrees[j] >= 11 ? 0.088 : 0.062;

        if (dist < minSpacing) {
          const rep = ((minSpacing - dist) / minSpacing) * 0.018;
          const rx = (dx / dist) * rep;
          const ry = (dy / dist) * rep;
          fx[i] += rx;
          fy[i] += ry;
          fx[j] -= rx;
          fy[j] -= ry;
        } else {
          const rep = 0.000018 / distSq;
          const rx = (dx / dist) * rep;
          const ry = (dy / dist) * rep;
          fx[i] += rx;
          fy[i] += ry;
          fx[j] -= rx;
          fy[j] -= ry;
        }
      }
    }

    for (let i = 0; i < count; i += 1) {
      for (const j of adj[i]) {
        if (j <= i) continue;
        const dx = coords[j].x - coords[i].x;
        const dy = coords[j].y - coords[i].y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const ideal = degrees[i] >= 11 || degrees[j] >= 11 ? 0.21 : 0.11;
        const pull = (dist - ideal) * 0.012;
        const px = (dx / dist) * pull;
        const py = (dy / dist) * pull;
        fx[i] += px;
        fy[i] += py;
        fx[j] -= px;
        fy[j] -= py;
      }
    }

    for (let i = 0; i < count; i += 1) {
      const dxCenter = coords[i].x - 0.5;
      const dyCenter = coords[i].y - 0.5;

      fx[i] += -dxCenter * 0.006;
      fy[i] += -dyCenter * 0.006;

      const softNorm = Math.hypot(dxCenter / softRx, dyCenter / softRy);
      if (softNorm > 1) {
        const excess = softNorm - 1;
        const containStrength = 0.022 * excess * (1 + excess);
        fx[i] += -(dxCenter / (softRx * softNorm)) * containStrength;
        fy[i] += -(dyCenter / (softRy * softNorm)) * containStrength;
      }

      coords[i].x += clamp(fx[i], -0.012, 0.012);
      coords[i].y += clamp(fy[i], -0.012, 0.012);

      const ox = coords[i].x - 0.5;
      const oy = coords[i].y - 0.5;
      const ellipDist = Math.hypot(ox / maxRx, oy / maxRy);
      if (ellipDist > 1) {
        coords[i].x = 0.5 + ox / ellipDist;
        coords[i].y = 0.5 + oy / ellipDist;
      }
    }
  }
}

function finalizeNetworkGraph(
  seed: number,
  coords: Array<{ x: number; y: number }>,
  adj: Array<Set<number>>,
  activeDefaultSet: ReadonlySet<number>,
): Exp01NetworkGraph {
  const nodes: NetworkNode[] = coords.map((pos, id) => {
    const neighbors = Array.from(adj[id]).sort((a, b) => a - b);
    const degree = neighbors.length;
    return {
      id,
      x: Number(pos.x.toFixed(4)),
      y: Number(pos.y.toFixed(4)),
      isActive: activeDefaultSet.has(id),
      isHub: degree >= 11,
      isCenterUser: id === 0,
      degree,
      neighbors,
    };
  });

  const edges: NetworkEdge[] = [];
  for (let u = 0; u < nodes.length; u += 1) {
    for (const v of nodes[u].neighbors) {
      if (u < v) {
        edges.push({ id: `${u}-${v}`, source: u, target: v });
      }
    }
  }

  const activeCount = nodes.filter((n) => n.isActive).length;
  const actualPrevalencePct = Math.round((activeCount / nodes.length) * 100);
  const centerNode = nodes[0];
  const centerActiveNeighbors = centerNode.neighbors.filter(
    (nid) => nodes[nid].isActive,
  ).length;
  const centerLocalExposurePct =
    centerNode.degree > 0
      ? Math.round((centerActiveNeighbors / centerNode.degree) * 100)
      : 0;

  const localMajorityNodeIds = new Set<number>();
  for (const node of nodes) {
    if (!node.isActive && hasLocalMajority(node, nodes)) {
      localMajorityNodeIds.add(node.id);
    }
  }

  return {
    seed,
    nodes,
    edges,
    actualPrevalencePct,
    centerLocalExposurePct,
    localMajorityNodeIds,
  };
}

/**
 * Generates a deterministic 100-node undirected simple graph for Stage 03 (INVESTIGATE):
 * - Scale-Free with seed 481 reuses the exact verified EXP01_NETWORK from DISCOVER & EXPLORE.
 * - Scale-Free with any other seed generates a Barabási–Albert preferential attachment variant (N = 100, m = 2)
 *   using superlinear degree weights (k_i + 1)^1.45.
 * - Erdős–Rényi generates a random G(100, 0.058) graph matching average degree density (~5.7),
 *   with every node guaranteed degree >= 1.
 */
export function buildInvestigateNetwork(
  topology: NetworkTopology,
  seed: number,
): Exp01NetworkGraph {
  const safeSeed = Math.min(9999, Math.max(0, Math.round(seed)));
  if (topology === 'scale-free' && safeSeed === EXP01_SEED) {
    return EXP01_NETWORK;
  }

  const rand = createMulberry32(
    topology === 'erdos-renyi' ? safeSeed + 1337 : safeSeed + 17,
  );

  const adj: Array<Set<number>> = Array.from(
    { length: EXP01_TOTAL_NODES },
    () => new Set<number>(),
  );
  const addEdge = (a: number, b: number) => {
    if (a === b) return;
    adj[a].add(b);
    adj[b].add(a);
  };

  if (topology === 'scale-free') {
    // Seed clique of m0 = 4 nodes
    for (let u = 0; u < 4; u += 1) {
      for (let v = u + 1; v < 4; v += 1) {
        addEdge(u, v);
      }
    }

    // Preferential attachment (m = 2 edges per incoming node, yielding ~4.0 mean degree)
    const m = 2;
    for (let v = 4; v < EXP01_TOTAL_NODES; v += 1) {
      const targets = new Set<number>();
      let safety = 0;
      while (targets.size < m && safety < 500) {
        safety += 1;
        let totalWeight = 0;
        for (let u = 0; u < v; u += 1) {
          if (!targets.has(u)) {
            totalWeight += Math.pow(adj[u].size + 1, 1.45);
          }
        }
        let threshold = rand() * totalWeight;
        for (let u = 0; u < v; u += 1) {
          if (targets.has(u)) continue;
          threshold -= Math.pow(adj[u].size + 1, 1.45);
          if (threshold <= 0) {
            targets.add(u);
            break;
          }
        }
      }
      for (const u of targets) {
        addEdge(v, u);
      }
    }
  } else {
    // Erdős–Rényi G(100, 0.058) matching average degree ~5.7
    const pEdge = 0.058;
    for (let u = 0; u < EXP01_TOTAL_NODES; u += 1) {
      for (let v = u + 1; v < EXP01_TOTAL_NODES; v += 1) {
        if (rand() < pEdge) {
          addEdge(u, v);
        }
      }
    }
    // Guarantee minimum degree >= 1 for every node
    for (let i = 0; i < EXP01_TOTAL_NODES; i += 1) {
      if (adj[i].size === 0) {
        let j = Math.floor(rand() * (EXP01_TOTAL_NODES - 1));
        if (j >= i) j += 1;
        addEdge(i, j);
      }
    }
  }

  // Initial golden-angle positions + deterministic radial jitter before force layout
  const coords: Array<{ x: number; y: number }> = new Array(EXP01_TOTAL_NODES);
  for (let id = 0; id < EXP01_TOTAL_NODES; id += 1) {
    const angle = id * 2.399963229728653 + rand() * 0.15;
    const t = id / EXP01_TOTAL_NODES;
    const degFactor = topology === 'scale-free' ? Math.max(0.18, 1 - adj[id].size / 28) : 1;
    const radius = (0.08 + 0.32 * Math.sqrt(t)) * degFactor + (rand() - 0.5) * 0.03;
    coords[id] = {
      x: clamp(0.5 + radius * Math.cos(angle), 0.12, 0.88),
      y: clamp(0.5 + radius * Math.sin(angle), 0.12, 0.88),
    };
  }

  runEllipticalForceLayout(coords, adj);

  const top10HubIds = new Set<number>(
    Array.from({ length: EXP01_TOTAL_NODES }, (_, id) => id)
      .sort((a, b) => adj[b].size - adj[a].size || a - b)
      .slice(0, 10),
  );

  return finalizeNetworkGraph(safeSeed, coords, adj, top10HubIds);
}

/**
 * Selects exact K active nodes according to the chosen activation strategy.
 */
export function selectActiveNodesByStrategy(params: {
  nodes: readonly NetworkNode[];
  topology: NetworkTopology;
  seed: number;
  strategy: ActivationStrategy;
  targetCount: number;
  currentActiveIds?: ReadonlySet<number>;
}): Set<number> {
  const { nodes, topology, seed, strategy, targetCount, currentActiveIds } = params;
  const k = Math.min(nodes.length, Math.max(0, Math.round(targetCount)));
  const safeSeed = Math.min(9999, Math.max(0, Math.round(seed)));

  if (strategy === 'hubs') {
    if (topology === 'scale-free' && safeSeed === EXP01_SEED && k === 10) {
      return new Set<number>(HUB_IDS);
    }
    const sorted = [...nodes].sort((a, b) => b.degree - a.degree || a.id - b.id);
    return new Set<number>(sorted.slice(0, k).map((n) => n.id));
  }

  if (strategy === 'peripheral') {
    const sorted = [...nodes].sort((a, b) => a.degree - b.degree || a.id - b.id);
    return new Set<number>(sorted.slice(0, k).map((n) => n.id));
  }

  if (strategy === 'random') {
    if (topology === 'scale-free' && safeSeed === EXP01_SEED && k === 10) {
      return new Set<number>(RANDOM_10_IDS);
    }
    const rand = createMulberry32(safeSeed + 997);
    const ids = nodes.map((n) => n.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return new Set<number>(ids.slice(0, k));
  }

  // Manual: adjust existing active set deterministically to match targetCount if slider moves
  const next = new Set<number>(currentActiveIds ?? []);
  if (next.size < k) {
    const rand = createMulberry32(safeSeed + 313);
    const remaining = nodes.map((n) => n.id).filter((id) => !next.has(id));
    for (let i = remaining.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
    for (const id of remaining) {
      if (next.size >= k) break;
      next.add(id);
    }
  } else if (next.size > k) {
    const arr = Array.from(next);
    for (let i = arr.length - 1; i >= k; i -= 1) {
      next.delete(arr[i]);
    }
  }
  return next;
}

/**
 * Maslov–Sneppen degree-preserving edge-swap rewiring (350 seeded attempts).
 * Preserves every node's exact degree k_i while shifting degree assortativity (r)
 * toward disassortative (r < 0) or assortative (r > 0) mixing.
 */
export function applyAssortativityRewiring(
  graph: Exp01NetworkGraph,
  mode: AssortativityMode,
  seed: number,
): Exp01NetworkGraph {
  if (mode === 'default') {
    return graph;
  }

  const n = graph.nodes.length;
  const adj: Array<Set<number>> = graph.nodes.map(
    (node) => new Set<number>(node.neighbors),
  );
  const edgePairs: Array<[number, number]> = graph.edges.map((e) => [
    e.source,
    e.target,
  ]);

  if (edgePairs.length < 2) {
    return graph;
  }

  const rand = createMulberry32(
    Math.min(9999, Math.max(0, Math.round(seed))) +
      (mode === 'assortative' ? 503 : 313),
  );

  const degrees = graph.nodes.map((node) => node.degree);
  const attempts = 600;

  for (let step = 0; step < attempts; step += 1) {
    const idx1 = Math.floor(rand() * edgePairs.length);
    const idx2 = Math.floor(rand() * edgePairs.length);
    if (idx1 === idx2) continue;

    const [a, b] = edgePairs[idx1];
    const [c, d] = edgePairs[idx2];

    // Must be 4 distinct vertices
    if (a === c || a === d || b === c || b === d) continue;

    const currentScore = degrees[a] * degrees[b] + degrees[c] * degrees[d];
    const score1 = degrees[a] * degrees[c] + degrees[b] * degrees[d];
    const score2 = degrees[a] * degrees[d] + degrees[b] * degrees[c];

    const canPair1 = !adj[a].has(c) && !adj[b].has(d);
    const canPair2 = !adj[a].has(d) && !adj[b].has(c);

    let chosen: 1 | 2 | null = null;
    if (mode === 'disassortative') {
      const ok1 = canPair1 && score1 < currentScore;
      const ok2 = canPair2 && score2 < currentScore;
      if (ok1 && ok2) chosen = score1 <= score2 ? 1 : 2;
      else if (ok1) chosen = 1;
      else if (ok2) chosen = 2;
    } else {
      const ok1 = canPair1 && score1 > currentScore;
      const ok2 = canPair2 && score2 > currentScore;
      if (ok1 && ok2) chosen = score1 >= score2 ? 1 : 2;
      else if (ok1) chosen = 1;
      else if (ok2) chosen = 2;
    }

    if (!chosen) continue;

    const [u1, v1, u2, v2] =
      chosen === 1 ? [a, c, b, d] : [a, d, b, c];

    adj[a].delete(b);
    adj[b].delete(a);
    adj[c].delete(d);
    adj[d].delete(c);

    adj[u1].add(v1);
    adj[v1].add(u1);
    adj[u2].add(v2);
    adj[v2].add(u2);

    edgePairs[idx1] = u1 < v1 ? [u1, v1] : [v1, u1];
    edgePairs[idx2] = u2 < v2 ? [u2, v2] : [v2, u2];
  }

  const nodes: NetworkNode[] = graph.nodes.map((orig, id) => {
    const neighbors = Array.from(adj[id]).sort((u, v) => u - v);
    return {
      ...orig,
      degree: neighbors.length,
      neighbors,
    };
  });

  const edges: NetworkEdge[] = [];
  for (let u = 0; u < n; u += 1) {
    for (const v of nodes[u].neighbors) {
      if (u < v) {
        edges.push({ id: `${u}-${v}`, source: u, target: v });
      }
    }
  }

  const centerNode = nodes[0];
  const centerActiveNeighbors = centerNode.neighbors.filter(
    (nid) => nodes[nid].isActive,
  ).length;
  const centerLocalExposurePct =
    centerNode.degree > 0
      ? Math.round((centerActiveNeighbors / centerNode.degree) * 100)
      : 0;

  const localMajorityNodeIds = new Set<number>();
  for (const node of nodes) {
    if (!node.isActive && hasLocalMajority(node, nodes)) {
      localMajorityNodeIds.add(node.id);
    }
  }

  return {
    ...graph,
    nodes,
    edges,
    centerLocalExposurePct,
    localMajorityNodeIds,
  };
}
