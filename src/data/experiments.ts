import type { ExperimentDefinition } from '../types/phenomenon';

export const EXPERIMENTS = {
  'majority-illusion': {
    id: 'majority-illusion',
    number: '01',
    slug: 'majority-illusion',
    status: 'live',
    title: {
      ar: 'وهم الأغلبية',
      en: 'Majority Illusion',
    },
    subtitle: {
      ar: 'كم هم حقاً؟',
      en: 'How Many Are They Really?',
    },
    summary: {
      ar: 'استكشف كيف يمكن لبنية شبكتك الاجتماعية أن تجعل رأياً محدود الانتشار يبدو كأنه رأي الأغلبية.',
      en: 'Explore how the structure of a social network can make a less common opinion appear to be the majority.',
    },
    accentToken: '--color-primary',
    pillars: [
      {
        id: 'theory',
        route: 'exp01-theory',
        label: {
          ar: 'التأصيل النظري',
          en: 'Theoretical Framework',
        },
      },
      {
        id: 'lab',
        route: 'exp01-discover',
        label: {
          ar: 'المختبر التفاعلي',
          en: 'Interactive Lab',
        },
      },
      {
        id: 'applied',
        route: 'exp01-applied',
        label: {
          ar: 'الدليل التطبيقي',
          en: 'Applied Guide',
        },
      },
    ],
    labStages: [
      {
        route: 'exp01-discover',
        label: {
          ar: 'اكتشف',
          en: 'Discover',
        },
      },
      {
        route: 'exp01-explore',
        label: {
          ar: 'جرّب',
          en: 'Explore',
        },
      },
      {
        route: 'exp01-investigate',
        label: {
          ar: 'حلّل',
          en: 'Investigate',
        },
      },
    ],
  },
} satisfies Record<string, ExperimentDefinition>;
