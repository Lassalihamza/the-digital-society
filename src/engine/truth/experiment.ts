import { createPrng, shuffled } from '../prng';

export interface ExperimentItem {
  id: string;
  isTrue: boolean;
}

export interface ExperimentPlan {
  /** Ids shown in the reading phase. */
  exposure: string[];
  /** Ids to judge: everything read before, plus an equal number of new ones. */
  judgement: string[];
}

/**
 * Half of the true and half of the false statements are read beforehand, so
 * repeated and new items are matched on how many are actually true.
 */
export function planExperiment(
  items: readonly ExperimentItem[],
  seed: number,
): ExperimentPlan {
  const rand = createPrng(seed);
  const half = (isTrue: boolean) => {
    const group = shuffled(
      items.filter((item) => item.isTrue === isTrue),
      rand,
    );
    return group.slice(0, Math.floor(group.length / 2));
  };
  return {
    exposure: shuffled([...half(true), ...half(false)], rand).map((i) => i.id),
    judgement: shuffled(items, rand).map((i) => i.id),
  };
}

export interface ExperimentResult {
  repeatedMean: number;
  newMean: number;
}

/** Mean truth rating (1-6) for statements seen before and for new ones. */
export function scoreExperiment(
  ratings: Readonly<Record<string, number>>,
  exposure: readonly string[],
): ExperimentResult {
  const mean = (values: number[]) =>
    values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
  const entries = Object.entries(ratings);
  return {
    repeatedMean: mean(
      entries.filter(([id]) => exposure.includes(id)).map(([, v]) => v),
    ),
    newMean: mean(
      entries.filter(([id]) => !exposure.includes(id)).map(([, v]) => v),
    ),
  };
}
