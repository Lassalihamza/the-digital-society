import type { ExperimentDefinition, PhenomenonId } from '../types/phenomenon';
import type { PlatformRoute } from '../types/platform';

function pillars(
  theory: PlatformRoute,
  lab: PlatformRoute,
  applied: PlatformRoute,
): ExperimentDefinition['pillars'] {
  return [
    {
      id: 'theory',
      route: theory,
      label: { ar: 'التأصيل النظري', en: 'Theoretical Framework' },
    },
    {
      id: 'lab',
      route: lab,
      label: { ar: 'المختبر التفاعلي', en: 'Interactive Lab' },
    },
    {
      id: 'applied',
      route: applied,
      label: { ar: 'الدليل التطبيقي', en: 'Applied Guide' },
    },
  ];
}

export const EXPERIMENTS: Record<PhenomenonId, ExperimentDefinition> = {
  'majority-illusion': {
    id: 'majority-illusion',
    number: '01',
    slug: 'majority-illusion',
    status: 'live',
    title: { ar: 'وهم الأغلبية', en: 'Majority Illusion' },
    subtitle: { ar: 'كم هم حقاً؟', en: 'How Many Are They Really?' },
    summary: {
      ar: 'استكشف كيف يمكن لبنية شبكتك الاجتماعية أن تجعل رأياً محدود الانتشار يبدو كأنه رأي الأغلبية.',
      en: 'Explore how the structure of a social network can make a less common opinion appear to be the majority.',
    },
    accentToken: '--color-primary',
    pillars: pillars('exp01-theory', 'exp01-discover', 'exp01-applied'),
    labStages: [
      { route: 'exp01-discover', label: { ar: 'اكتشف', en: 'Discover' } },
      { route: 'exp01-explore', label: { ar: 'جرّب', en: 'Explore' } },
      { route: 'exp01-investigate', label: { ar: 'حلّل', en: 'Investigate' } },
    ],
  },
  'spiral-of-silence': {
    id: 'spiral-of-silence',
    number: '02',
    slug: 'spiral-of-silence',
    status: 'live',
    title: { ar: 'لولب الصمت', en: 'Spiral of Silence' },
    subtitle: { ar: 'من الذي سكت أولاً؟', en: 'Who Went Quiet First?' },
    summary: {
      ar: 'راقب مجتمعاً لا يغيّر أحدٌ فيه رأيه، ومع ذلك ينقلب صوته المسموع لأن بعض أفراده قرّروا الصمت.',
      en: 'Watch a community where nobody changes their mind, yet the audible opinion flips because some people stop talking.',
    },
    accentToken: '--color-secondary',
    pillars: pillars('exp02-theory', 'exp02-lab', 'exp02-applied'),
    labStages: [],
  },
  'illusory-truth': {
    id: 'illusory-truth',
    number: '03',
    slug: 'illusory-truth',
    status: 'live',
    title: { ar: 'أثر الحقيقة الوهمية', en: 'Illusory Truth Effect' },
    subtitle: { ar: 'سمعتُها من قبل… إذن هي صحيحة؟', en: 'I’ve Heard It Before, So It’s True?' },
    summary: {
      ar: 'كن أنت المشارك: اقرأ عبارات، ثم احكم على صحتها، واكتشف إن كان مجرد التكرار قد حرّك أحكامك.',
      en: 'Be the participant: read some statements, judge them, and find out whether repetition alone nudged your verdicts.',
    },
    accentToken: '--color-warning',
    pillars: pillars('exp03-theory', 'exp03-lab', 'exp03-applied'),
    labStages: [],
  },
  'algorithmic-curation': {
    id: 'algorithmic-curation',
    number: '04',
    slug: 'algorithmic-curation',
    status: 'live',
    title: { ar: 'الانتقاء الخوارزمي', en: 'Algorithmic Curation' },
    subtitle: { ar: 'النافذة الخوارزمية: من رتّب ما تراه؟', en: 'The Algorithmic Window: Who Arranged Your View?' },
    summary: {
      ar: 'المنشورات نفسها، من الأشخاص أنفسهم، في خلاصتين مختلفتي الترتيب: قارن المجتمعين اللذين تراهما.',
      en: 'The same posts by the same people in two feeds with different sorting: compare the two societies you see.',
    },
    accentToken: '--color-info',
    pillars: pillars('exp04-theory', 'exp04-lab', 'exp04-applied'),
    labStages: [],
  },
};

export const EXPERIMENT_LIST: readonly ExperimentDefinition[] = [
  EXPERIMENTS['majority-illusion'],
  EXPERIMENTS['spiral-of-silence'],
  EXPERIMENTS['illusory-truth'],
  EXPERIMENTS['algorithmic-curation'],
];

/** Every route that belongs to a study, whichever pillar or lab stage it is. */
export function getExperimentByRoute(
  route: PlatformRoute,
): ExperimentDefinition | undefined {
  return EXPERIMENT_LIST.find(
    (experiment) =>
      experiment.pillars.some((pillar) => pillar.route === route) ||
      experiment.labStages.some((stage) => stage.route === route),
  );
}

export function getPillarRoute(
  experiment: ExperimentDefinition,
  pillarId: ExperimentDefinition['pillars'][number]['id'],
): PlatformRoute {
  return (
    experiment.pillars.find((pillar) => pillar.id === pillarId)?.route ?? 'home'
  );
}
