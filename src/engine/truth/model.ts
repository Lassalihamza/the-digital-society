import { clamp, createPrng, gaussian } from '../prng';

export interface TruthParams {
  /** How often readers met the claim before judging it. */
  repetitions: number;
  /** How believable the claim sounds on first contact (%). */
  plausibilityPct: number;
  /** Share (%) of readers who stop to ask "is this accurate?". */
  checkPct: number;
  /** Days between the last exposure and the judgement. */
  delayDays: number;
  seed: number;
}

export const TRUTH_READERS = 100;
export const TRUTH_MAX_REPETITIONS = 12;

export const TRUTH_DEFAULTS: TruthParams = {
  repetitions: 3,
  plausibilityPct: 45,
  checkPct: 0,
  delayDays: 1,
  seed: 481,
};

/** Illustrative coefficients: chosen for shape, not fitted to a dataset. */
const FLUENCY_GAIN = 0.28;
const CHECK_DAMPING = 0.75;
const DECAY_DAYS = 30;

const logit = (p: number) => Math.log(p / (1 - p));
const logistic = (z: number) => 1 / (1 + Math.exp(-z));

/**
 * Familiarity grows with the logarithm of repetition (the first repeat matters
 * most), fades with delay, and is discounted by readers who check accuracy.
 */
export function fluencyBoost(
  repetitions: number,
  delayDays: number,
  checks: boolean,
): number {
  const familiarity =
    FLUENCY_GAIN * Math.log2(1 + Math.max(0, repetitions)) * Math.exp(-delayDays / DECAY_DAYS);
  return checks ? familiarity * (1 - CHECK_DAMPING) : familiarity;
}

export interface TruthReader {
  checks: boolean;
  /** Belief 0..1 with no prior exposure. */
  novel: number;
  /** Belief 0..1 after the repetitions. */
  repeated: number;
}

export interface TruthRun {
  readers: TruthReader[];
  novelPct: number;
  repeatedPct: number;
  /** Mean belief (%) for 0..TRUTH_MAX_REPETITIONS repetitions. */
  curve: number[];
}

export function runTruthModel(params: TruthParams): TruthRun {
  const rand = createPrng(params.seed + 6007);
  const base = logit(clamp(params.plausibilityPct, 5, 95) / 100);
  const checkers = Math.round((clamp(params.checkPct, 0, 100) / 100) * TRUTH_READERS);
  const people = Array.from({ length: TRUTH_READERS }, () => ({
    leaning: gaussian(rand) * 0.7,
    rank: rand(),
  }));
  const checkSet = new Set(
    people
      .map((p, i) => ({ i, rank: p.rank }))
      .sort((a, b) => a.rank - b.rank)
      .slice(0, checkers)
      .map((p) => p.i),
  );

  const belief = (index: number, repetitions: number) =>
    logistic(
      base +
        people[index].leaning +
        fluencyBoost(repetitions, params.delayDays, checkSet.has(index)),
    );
  const mean = (repetitions: number) =>
    (people.reduce((sum, _, i) => sum + belief(i, repetitions), 0) / people.length) * 100;

  return {
    readers: people.map((_, i) => ({
      checks: checkSet.has(i),
      novel: belief(i, 0),
      repeated: belief(i, params.repetitions),
    })),
    novelPct: mean(0),
    repeatedPct: mean(params.repetitions),
    curve: Array.from({ length: TRUTH_MAX_REPETITIONS + 1 }, (_, r) => mean(r)),
  };
}
