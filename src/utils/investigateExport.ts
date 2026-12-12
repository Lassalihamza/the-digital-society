import type {
  ActivationStrategy,
  AssortativityMode,
  NetworkNode,
  NetworkTopology,
} from '../data/exp01Network';
import type { InvestigateScientificMetrics } from './majorityIllusionMath';
import { formatSeed4 } from './majorityIllusionMath';

export interface ParsedInvestigateUrlState {
  hasInvestigateView: boolean;
  topology: NetworkTopology;
  assortativity: AssortativityMode;
  strategy: ActivationStrategy;
  prevalencePct: number;
  seed: number;
  isXRayMode: boolean;
}

const VALID_TOPOLOGIES = new Set<NetworkTopology>(['scale-free', 'erdos-renyi']);
const VALID_ASSORT = new Set<AssortativityMode>([
  'disassortative',
  'default',
  'assortative',
]);
const VALID_STRATEGIES = new Set<ActivationStrategy>([
  'hubs',
  'random',
  'peripheral',
  'manual',
]);

/**
 * Safely parses and sanitizes Investigate state from URL search params.
 * Malformed or out-of-range parameters silently clamp/fall back to safe defaults.
 */
export function parseInvestigateUrlParams(
  search: string,
): ParsedInvestigateUrlState {
  const defaults: ParsedInvestigateUrlState = {
    hasInvestigateView: false,
    topology: 'scale-free',
    assortativity: 'default',
    strategy: 'hubs',
    prevalencePct: 10,
    seed: 481,
    isXRayMode: false,
  };

  try {
    const params = new URLSearchParams(search);
    const view = params.get('view');
    const hasLabParams =
      view === 'investigate' ||
      params.has('net') ||
      params.has('assort') ||
      params.has('strat') ||
      params.has('seed');

    if (!hasLabParams) {
      return defaults;
    }

    const rawNet = params.get('net') as NetworkTopology | null;
    const topology =
      rawNet && VALID_TOPOLOGIES.has(rawNet) ? rawNet : defaults.topology;

    const rawAssort = params.get('assort') as AssortativityMode | null;
    const assortativity =
      rawAssort && VALID_ASSORT.has(rawAssort)
        ? rawAssort
        : defaults.assortativity;

    const rawStrat = params.get('strat') as ActivationStrategy | null;
    const strategy =
      rawStrat && VALID_STRATEGIES.has(rawStrat) ? rawStrat : defaults.strategy;

    const rawP = Number.parseInt(params.get('p') ?? '', 10);
    const prevalencePct = Number.isFinite(rawP)
      ? Math.min(35, Math.max(5, rawP))
      : defaults.prevalencePct;

    const rawSeed = Number.parseInt(params.get('seed') ?? '', 10);
    const seed = Number.isFinite(rawSeed)
      ? Math.min(9999, Math.max(0, rawSeed))
      : defaults.seed;

    const isXRayMode = params.get('xray') === '1' || params.get('xray') === 'true';

    return {
      hasInvestigateView: view === 'investigate',
      topology,
      assortativity,
      strategy,
      prevalencePct,
      seed,
      isXRayMode,
    };
  } catch {
    return defaults;
  }
}

export function buildInvestigateShareUrl(params: {
  topology: NetworkTopology;
  assortativity: AssortativityMode;
  strategy: ActivationStrategy;
  prevalencePct: number;
  seed: number;
  isXRayMode: boolean;
}): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.searchParams.set('view', 'investigate');
  url.searchParams.set('net', params.topology);
  url.searchParams.set('assort', params.assortativity);
  url.searchParams.set('strat', params.strategy);
  url.searchParams.set('p', String(Math.min(100, Math.max(0, Math.round(params.prevalencePct)))));
  url.searchParams.set('seed', formatSeed4(params.seed));
  url.searchParams.set('xray', params.isXRayMode ? '1' : '0');
  return url.toString();
}

export function generateInvestigateCsv(params: {
  topology: NetworkTopology;
  assortativity: AssortativityMode;
  strategy: ActivationStrategy;
  seed: number;
  nodes: readonly NetworkNode[];
  activeNodeIds: ReadonlySet<number>;
  metrics: InvestigateScientificMetrics;
}): string {
  const {
    topology,
    assortativity,
    strategy,
    seed,
    nodes,
    activeNodeIds,
    metrics,
  } = params;

  const seedStr = formatSeed4(seed);
  const metadataLine = `# model=${topology},assortativity=${assortativity},strategy=${strategy},seed=${seedStr},prevalence=${metrics.actualPrevalencePct.toFixed(1)},mir=${metrics.majorityIllusionRatePct.toFixed(1)},leb=${metrics.localExposureBiasPct.toFixed(1)},rho_kx=${metrics.degreeActivityCorrelation.toFixed(2)},r=${metrics.degreeAssortativity.toFixed(2)},sim_version=1.0`;
  const headerLine =
    'node_id,degree,is_active,active_neighbors,local_exposure_pct,has_local_majority';

  const rows = nodes.map((node) => {
    const k = node.neighbors.length;
    const isActive = activeNodeIds.has(node.id) ? 1 : 0;
    let activeNeighbors = 0;
    for (const nb of node.neighbors) {
      if (activeNodeIds.has(nb)) activeNeighbors += 1;
    }
    const localExposurePct = k > 0 ? ((activeNeighbors / k) * 100).toFixed(1) : '0.0';
    const hasLocalMajority = k > 0 && 2 * activeNeighbors > k ? 1 : 0;
    return `${node.id},${k},${isActive},${activeNeighbors},${localExposurePct},${hasLocalMajority}`;
  });

  return [metadataLine, headerLine, ...rows].join('\n');
}

export function downloadCsvFile(filename: string, csvContent: string): void {
  if (typeof document === 'undefined') return;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
