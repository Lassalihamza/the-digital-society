import type { PhenomenonId } from '../../../types/phenomenon';

/**
 * Figures that report back to the notebook, by study. Kept apart from the
 * components so the home page can count them without loading any.
 */
export const PLAYABLE_FIGURES: Record<PhenomenonId, readonly string[]> = {
  'majority-illusion': ['majority/trend-maker'],
  'spiral-of-silence': ['silence/scrubber', 'silence/lines', 'silence/threshold', 'silence/effect-size'],
  'illusory-truth': ['truth/repeat', 'truth/fluency', 'truth/draw', 'truth/same-claim', 'truth/pause'],
  'algorithmic-curation': ['curation/sort', 'curation/gatekeeper', 'curation/dial', 'curation/exposure'],
};
