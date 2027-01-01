import { describe, expect, it } from 'vitest';
import { SMALL_TOWN_EDGES, SMALL_TOWN_SIZE, correlatedCloud, fooledBy } from '../reading';
import { TRUTH_DEFAULTS, runTruthModel } from '../truth/model';
import { FEED_DEFAULTS, runFeed } from '../feed/model';
import { SPIRAL_DEFAULTS, runSpiral } from '../spiral/model';

describe('in-chapter figures show what their text claims', () => {
  it('trend maker: three hubs fool everyone else, three ordinary people fool nobody', () => {
    expect(new Set(SMALL_TOWN_EDGES.map(([a, b]) => [a, b].sort().join())).size).toBe(SMALL_TOWN_EDGES.length);
    expect(fooledBy(new Set([0, 1, 2]))).toHaveLength(SMALL_TOWN_SIZE - 3);
    expect(fooledBy(new Set([3, 7, 11]))).toHaveLength(0);
  });

  it.each([0.1, 0.34, 0.8])('clouds have a sample correlation of exactly %s', (r) => {
    const points = correlatedCloud(r, 130, 900);
    const actual = points.reduce((sum, p) => sum + p.x * p.y, 0) / points.length;
    expect(actual).toBeCloseTo(r, 10);
  });

  it('repeat card and curve: each repetition adds less than the one before', () => {
    const { curve } = runTruthModel(TRUTH_DEFAULTS);
    const gains = curve.slice(1).map((v, i) => v - curve[i]);
    gains.slice(1).forEach((gain, i) => expect(gain).toBeLessThan(gains[i]));
    expect(gains.at(-1)).toBeGreaterThan(0);
  });

  it('pause and ask: the gap can be brought under the target but never to zero', () => {
    const best = runTruthModel({ ...TRUTH_DEFAULTS, checkPct: 100, delayDays: 30 });
    const gap = best.repeatedPct - best.novelPct;
    expect(gap).toBeLessThanOrEqual(4);
    expect(gap).toBeGreaterThan(0);
  });

  it('engagement dial: turning it up raises the opponents’ share of the feed', () => {
    const share = (rankPct: number) =>
      runFeed({ ...FEED_DEFAULTS, rankPct }).rounds.at(-1)!.rankedSummary.opposeSeenPct;
    expect(share(80)).toBeGreaterThan(share(0) + 20);
  });

  it('silence scrubber: the majority quiets while opinions stay put', () => {
    const { series } = runSpiral(SPIRAL_DEFAULTS);
    expect(series.at(-1)!.majoritySilentPct).toBeGreaterThan(20);
    expect(series.at(-1)!.truePct).toBe(series[0].truePct);
    expect(series.at(-1)!.voicedPct).toBeGreaterThan(series[0].voicedPct);
  });
});
