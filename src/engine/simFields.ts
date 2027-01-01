import type { FeedParams } from './feed/model';
import type { SimField } from './simState';
import type { SpiralNetwork, SpiralParams } from './spiral/model';
import type { TruthParams } from './truth/model';

export const SPIRAL_NETWORKS: readonly SpiralNetwork[] = [
  'neighbourhood',
  'hubs',
  'random',
];

export const SPIRAL_FIELDS: readonly SimField<SpiralParams>[] = [
  { key: 'minorityPct', code: 'm', min: 5, max: 50 },
  { key: 'vocalPct', code: 'v', min: 0, max: 100 },
  { key: 'fearPct', code: 'f', min: 10, max: 80 },
  { key: 'mediaPct', code: 'w', min: 0, max: 100 },
  { key: 'coveragePct', code: 'c', min: 0, max: 100 },
  { key: 'network', code: 'n', min: 0, max: 2, options: SPIRAL_NETWORKS },
  { key: 'seed', code: 's', min: 1, max: 9999 },
];

export const TRUTH_FIELDS: readonly SimField<TruthParams>[] = [
  { key: 'repetitions', code: 'r', min: 0, max: 12 },
  { key: 'plausibilityPct', code: 'p', min: 10, max: 90 },
  { key: 'checkPct', code: 'c', min: 0, max: 100 },
  { key: 'delayDays', code: 'd', min: 0, max: 60 },
  { key: 'seed', code: 's', min: 1, max: 9999 },
];

export const FEED_FIELDS: readonly SimField<FeedParams>[] = [
  { key: 'opposePct', code: 'o', min: 5, max: 60 },
  { key: 'heatPct', code: 'h', min: 0, max: 100 },
  { key: 'rankPct', code: 'r', min: 0, max: 100 },
  { key: 'arousalX10', code: 'a', min: 10, max: 60 },
  { key: 'windowSize', code: 'w', min: 5, max: 20 },
  { key: 'seed', code: 's', min: 1, max: 9999 },
];
