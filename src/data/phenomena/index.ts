import type { Language } from '../../types/platform';
import type { PhenomenonAppliedGuide, PhenomenonId } from '../../types/phenomenon';
import { CURATION_APPLIED, CURATION_THEORY } from './algorithmicCuration';
import { TRUTH_APPLIED, TRUTH_THEORY } from './illusoryTruth';
import {
  MAJORITY_ILLUSION_THEORY,
  type PhenomenonTheoryContent,
} from './majorityIllusion';
import { MAJORITY_ILLUSION_APPLIED_GUIDE } from './majorityIllusionStory';
import { SPIRAL_APPLIED, SPIRAL_THEORY } from './spiralOfSilence';

export const THEORY_CONTENT: Record<
  PhenomenonId,
  Record<Language, PhenomenonTheoryContent>
> = {
  'majority-illusion': MAJORITY_ILLUSION_THEORY,
  'spiral-of-silence': SPIRAL_THEORY,
  'illusory-truth': TRUTH_THEORY,
  'algorithmic-curation': CURATION_THEORY,
};

export const APPLIED_GUIDES: Record<PhenomenonId, PhenomenonAppliedGuide> = {
  'majority-illusion': MAJORITY_ILLUSION_APPLIED_GUIDE,
  'spiral-of-silence': SPIRAL_APPLIED,
  'illusory-truth': TRUTH_APPLIED,
  'algorithmic-curation': CURATION_APPLIED,
};
