import { clamp, createPrng, shuffled } from '../prng';

export interface FeedParams {
  /** Share (%) of the population that opposes the proposal. */
  opposePct: number;
  /** Share (%) of opponents' posts written in a heated register. */
  heatPct: number;
  /** Weight (%) the ranking gives to engagement rather than recency. */
  rankPct: number;
  /** How many times more likely a heated post is to be engaged with (x10). */
  arousalX10: number;
  /** Posts a reader sees per visit. */
  windowSize: number;
  seed: number;
}

export const FEED_POPULATION = 400;
export const FEED_ROUNDS = 30;
export const FEED_POSTS_PER_ROUND = 40;

export const FEED_DEFAULTS: FeedParams = {
  opposePct: 30,
  heatPct: 60,
  rankPct: 80,
  arousalX10: 30,
  windowSize: 10,
  seed: 481,
};

/** Posts by supporters are heated at a low, fixed rate. */
export const SUPPORTER_HEAT = 0.08;

export interface FeedPost {
  id: number;
  round: number;
  opposes: boolean;
  heated: boolean;
  /** Index used to pick the bilingual snippet. */
  variant: number;
  engagements: number;
  impressions: number;
}

export interface FeedSummary {
  opposeSeenPct: number;
  heatedSeenPct: number;
}

export interface FeedRound {
  chronological: FeedPost[];
  ranked: FeedPost[];
  chronologicalSummary: FeedSummary;
  rankedSummary: FeedSummary;
}

export interface FeedRun {
  /** Actual share of opponents in the population. */
  trueOpposePct: number;
  /** Actual share of heated posts among everything published. */
  trueHeatedPct: number;
  rounds: FeedRound[];
}

const BASE_ENGAGEMENT = 0.06;
const TEST_AUDIENCE = 40;
const HALF_LIFE_ROUNDS = 4;

/**
 * Both feeds draw on the same posts by the same people. The only difference
 * is the sort order: newest first, or a blend of recency and engagement.
 */
export function runFeed(params: FeedParams, rounds = FEED_ROUNDS): FeedRun {
  const rand = createPrng(params.seed + 4001);
  const population = FEED_POPULATION;
  const opponents = Math.round((clamp(params.opposePct, 0, 100) / 100) * population);
  const heat = clamp(params.heatPct, 0, 100) / 100;
  const weight = clamp(params.rankPct, 0, 100) / 100;
  const arousal = clamp(params.arousalX10, 10, 100) / 10;
  const windowSize = Math.round(clamp(params.windowSize, 5, 20));

  // Everyone posts equally often: authors are dealt from a reshuffled deck.
  const people = Array.from({ length: population }, (_, i) => i);
  let deck: number[] = [];
  const posts: FeedPost[] = [];
  const out: FeedRound[] = [];
  let heatedPublished = 0;
  let chronoSeen = 0;
  let chronoOppose = 0;
  let chronoHeated = 0;
  let rankSeen = 0;
  let rankOppose = 0;
  let rankHeated = 0;

  const engageChance = (post: FeedPost) =>
    Math.min(0.9, BASE_ENGAGEMENT * (post.heated ? arousal : 1));

  for (let round = 0; round < rounds; round += 1) {
    const fresh: FeedPost[] = [];
    for (let k = 0; k < FEED_POSTS_PER_ROUND; k += 1) {
      if (deck.length === 0) deck = shuffled(people, rand);
      const author = deck.pop() as number;
      const opposes = author < opponents;
      const heated = rand() < (opposes ? heat : SUPPORTER_HEAT);
      if (heated) heatedPublished += 1;
      const post: FeedPost = {
        id: posts.length + k,
        round,
        opposes,
        heated,
        variant: Math.floor(rand() * 4),
        engagements: 0,
        impressions: TEST_AUDIENCE,
      };
      // Every post is first shown to a small test audience.
      for (let v = 0; v < TEST_AUDIENCE; v += 1) {
        if (rand() < engageChance(post)) post.engagements += 1;
      }
      fresh.push(post);
    }
    posts.push(...fresh);

    const chronological = posts.slice(-windowSize).reverse();

    // Only recent posts compete; older ones have decayed below relevance.
    const candidates = posts.filter((p) => round - p.round <= HALF_LIFE_ROUNDS * 2);
    const maxEngagement = Math.max(1, ...candidates.map((p) => p.engagements));
    const newest = posts.length;
    const score = (p: FeedPost) => {
      const freshness = 1 - (newest - 1 - p.id) / (FEED_POSTS_PER_ROUND * HALF_LIFE_ROUNDS * 2.3);
      const decay = Math.pow(0.5, (round - p.round) / HALF_LIFE_ROUNDS);
      return (1 - weight) * freshness + weight * (p.engagements / maxEngagement) * decay;
    };
    const ranked = [...candidates]
      .sort((a, b) => score(b) - score(a) || b.id - a.id)
      .slice(0, windowSize);

    for (const p of chronological) {
      chronoSeen += 1;
      if (p.opposes) chronoOppose += 1;
      if (p.heated) chronoHeated += 1;
    }
    for (const p of ranked) {
      rankSeen += 1;
      if (p.opposes) rankOppose += 1;
      if (p.heated) rankHeated += 1;
    }

    out.push({
      chronological: chronological.map((p) => ({ ...p })),
      ranked: ranked.map((p) => ({ ...p })),
      chronologicalSummary: {
        opposeSeenPct: (chronoOppose / chronoSeen) * 100,
        heatedSeenPct: (chronoHeated / chronoSeen) * 100,
      },
      rankedSummary: {
        opposeSeenPct: (rankOppose / rankSeen) * 100,
        heatedSeenPct: (rankHeated / rankSeen) * 100,
      },
    });

    // Being shown earns more engagement, which earns more showings.
    for (const p of ranked) {
      p.impressions += TEST_AUDIENCE;
      for (let v = 0; v < TEST_AUDIENCE; v += 1) {
        if (rand() < engageChance(p)) p.engagements += 1;
      }
    }
  }

  return {
    trueOpposePct: (opponents / population) * 100,
    trueHeatedPct: (heatedPublished / posts.length) * 100,
    rounds: out,
  };
}
