import type { BilingualText, PhenomenonId } from '../types/phenomenon';

export interface StudyPreview {
  from: string;
  fromLabel: BilingualText;
  to: string;
  toLabel: BilingualText;
}

/**
 * Headline numbers on the study cards. They are the labs' own default runs;
 * `engines.test.ts` fails if a model change makes one of them untrue.
 */
export const STUDY_PREVIEWS: Record<PhenomenonId, StudyPreview> = {
  'majority-illusion': {
    from: '10%',
    fromLabel: { ar: 'يحملون الرأي', en: 'hold the opinion' },
    to: '68%',
    toLabel: { ar: 'يرونه أغلبية حولهم', en: 'see it as the majority around them' },
  },
  'spiral-of-silence': {
    from: '30%',
    fromLabel: { ar: 'يؤمنون بالرأي', en: 'believe it' },
    to: '43%',
    toLabel: { ar: 'حصته مما يُسمع', en: 'of what is heard' },
  },
  'illusory-truth': {
    from: '44%',
    fromLabel: { ar: 'الصدق المُدرَك أول مرة', en: 'perceived truth at first' },
    to: '57%',
    toLabel: { ar: 'بعد ثلاث مرات تكرار', en: 'after three repetitions' },
  },
  'algorithmic-curation': {
    from: '30%',
    fromLabel: { ar: 'يعارضون الاقتراح', en: 'oppose the proposal' },
    to: '73%',
    toLabel: { ar: 'حصتهم من الخلاصة المرتّبة', en: 'of the ranked feed' },
  },
};
