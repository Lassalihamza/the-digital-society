import { describe, expect, it } from 'vitest';
import { STUDY_PREVIEWS } from '../../data/studyPreviews';
import { TRUTH_STATEMENTS } from '../../data/truthStatements';
import { FEED_DEFAULTS, runFeed } from '../feed/model';
import { FEED_FIELDS, SPIRAL_FIELDS, TRUTH_FIELDS } from '../simFields';
import { decodeSim, encodeSim } from '../simState';
import { SPIRAL_DEFAULTS, SPIRAL_STEPS, runSpiral } from '../spiral/model';
import { planExperiment, scoreExperiment } from '../truth/experiment';
import { TRUTH_DEFAULTS, runTruthModel } from '../truth/model';

const last = <T,>(items: readonly T[]): T => items[items.length - 1];
const pct = (value: number) => `${Math.round(value)}%`;

describe('spiral of silence', () => {
  it('never changes a private opinion', () => {
    const run = runSpiral(SPIRAL_DEFAULTS);
    expect(run.series).toHaveLength(SPIRAL_STEPS + 1);
    expect(new Set(run.series.map((s) => s.truePct)).size).toBe(1);
  });

  it('is reproducible from its seed', () => {
    expect(runSpiral(SPIRAL_DEFAULTS).series).toEqual(
      runSpiral(SPIRAL_DEFAULTS).series,
    );
  });

  it('keeps the whole hard core speaking', () => {
    const run = runSpiral({ ...SPIRAL_DEFAULTS, fearPct: 80, coveragePct: 0 });
    const offset = SPIRAL_STEPS * run.vocal.length;
    run.vocal.forEach((isVocal, i) => {
      if (isVocal) expect(run.speaking[offset + i]).toBe(1);
    });
  });

  it.each([7, 99, 481, 1234])(
    'fear silences more of the majority (seed %i)',
    (seed) => {
      const silent = (fearPct: number) =>
        last(runSpiral({ ...SPIRAL_DEFAULTS, seed, fearPct }).series)
          .majoritySilentPct;
      expect(silent(70)).toBeGreaterThan(silent(20));
    },
  );
});

describe('algorithmic curation', () => {
  it('gives both feeds the same posts when engagement has no weight', () => {
    const run = runFeed({ ...FEED_DEFAULTS, rankPct: 0 });
    for (const round of run.rounds) {
      expect(round.ranked.map((p) => p.id)).toEqual(
        round.chronological.map((p) => p.id),
      );
    }
  });

  it.each([7, 99, 481, 1234])(
    'engagement ranking amplifies the heated camp (seed %i)',
    (seed) => {
      const round = last(runFeed({ ...FEED_DEFAULTS, seed }).rounds);
      expect(round.rankedSummary.opposeSeenPct).toBeGreaterThan(
        round.chronologicalSummary.opposeSeenPct + 15,
      );
    },
  );
});

describe('illusory truth', () => {
  it('gains most at the first repetition, and ever less afterwards', () => {
    const { curve } = runTruthModel(TRUTH_DEFAULTS);
    const gains = curve.slice(1).map((value, i) => value - curve[i]);
    gains.forEach((gain, i) => {
      expect(gain).toBeGreaterThan(0);
      if (i > 0) expect(gain).toBeLessThan(gains[i - 1]);
    });
  });

  it('weakens with accuracy checks and with delay', () => {
    const effect = (patch: object) => {
      const run = runTruthModel({ ...TRUTH_DEFAULTS, ...patch });
      return run.repeatedPct - run.novelPct;
    };
    expect(effect({ checkPct: 100 })).toBeLessThan(effect({}));
    expect(effect({ delayDays: 30 })).toBeLessThan(effect({}));
    expect(effect({ repetitions: 0 })).toBeCloseTo(0);
  });

  it('matches repeated and new statements on how many are true', () => {
    for (const seed of [1, 2, 3, 500]) {
      const plan = planExperiment(TRUTH_STATEMENTS, seed);
      const truths = plan.exposure.filter(
        (id) => TRUTH_STATEMENTS.find((s) => s.id === id)?.isTrue,
      );
      expect(plan.exposure).toHaveLength(6);
      expect(truths).toHaveLength(3);
      expect(new Set(plan.judgement).size).toBe(12);
    }
  });

  it('scores repeated and new ratings separately', () => {
    expect(scoreExperiment({ a: 6, b: 4, c: 1 }, ['a', 'b'])).toEqual({
      repeatedMean: 5,
      newMean: 1,
    });
  });
});

describe('home page previews match the default lab runs', () => {
  it('spiral', () => {
    const end = last(runSpiral(SPIRAL_DEFAULTS).series);
    expect(pct(end.truePct)).toBe(STUDY_PREVIEWS['spiral-of-silence'].from);
    expect(pct(end.voicedPct)).toBe(STUDY_PREVIEWS['spiral-of-silence'].to);
  });
  it('truth', () => {
    const run = runTruthModel(TRUTH_DEFAULTS);
    expect(pct(run.novelPct)).toBe(STUDY_PREVIEWS['illusory-truth'].from);
    expect(pct(run.repeatedPct)).toBe(STUDY_PREVIEWS['illusory-truth'].to);
  });
  it('feed', () => {
    const run = runFeed(FEED_DEFAULTS);
    expect(pct(run.trueOpposePct)).toBe(
      STUDY_PREVIEWS['algorithmic-curation'].from,
    );
    expect(pct(last(run.rounds).rankedSummary.opposeSeenPct)).toBe(
      STUDY_PREVIEWS['algorithmic-curation'].to,
    );
  });
});

describe('shareable lab state', () => {
  it('round-trips every lab', () => {
    const spiral = { ...SPIRAL_DEFAULTS, network: 'hubs' as const, seed: 77 };
    expect(
      decodeSim(SPIRAL_FIELDS, encodeSim(SPIRAL_FIELDS, spiral), SPIRAL_DEFAULTS),
    ).toEqual(spiral);
    expect(
      decodeSim(TRUTH_FIELDS, encodeSim(TRUTH_FIELDS, TRUTH_DEFAULTS), {
        ...TRUTH_DEFAULTS,
        seed: 1,
      }),
    ).toEqual(TRUTH_DEFAULTS);
    expect(
      decodeSim(FEED_FIELDS, encodeSim(FEED_FIELDS, FEED_DEFAULTS), {
        ...FEED_DEFAULTS,
        seed: 1,
      }),
    ).toEqual(FEED_DEFAULTS);
  });

  it('clamps and ignores hostile input', () => {
    const params = decodeSim(
      SPIRAL_FIELDS,
      'm999-n9-z4-<script>',
      SPIRAL_DEFAULTS,
    );
    expect(params.minorityPct).toBe(50);
    expect(params.network).toBe('random');
    expect(params.seed).toBe(SPIRAL_DEFAULTS.seed);
  });
});
