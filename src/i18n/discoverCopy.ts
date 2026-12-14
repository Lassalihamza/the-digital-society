import type { Language } from '../types/platform';

export interface DiscoverCopy {
  header: {
    subtitle: string;
    stepperAriaLabel: string;
    steps: {
      discover: string;
      explore: string;
      investigate: string;
    };
  };
  stage: {
    eyebrow: string;
    beatCounterPrefix: string;
    beatCounterOf: string;
    skipToExplore: string;
    youLabel: string;
    legend: {
      beat1You: string;
      beat1Active: string;
      beat1Inactive: string;
      you: string;
      active: string;
      inactive: string;
      localMajority: string;
      hubEdge: string;
    };
    canvasAriaLabels: {
      beat1: string;
      beat2: string;
      beat3: string;
    };
    beat1: {
      headline: string;
      sliderAriaLabel: string;
      estimateLabel: string;
      cta: string;
    };
    beat2: {
      yourEstimateLabel: string;
      actualPrevalenceLabel: string;
      gapLabel: string;
      explanation: string;
      cta: string;
    };
    beat3: {
      headline: string;
      prompt: string;
      cta: string;
    };
    tabs: readonly {
      beat: 1 | 2 | 3;
      number: string;
      label: string;
    }[];
  };
  explainer: {
    heading: string;
    items: readonly {
      number: string;
      title: string;
      body: string;
    }[];
  };
  bridge: {
    label: string;
  };
  stagePlaceholders: {
    explore: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      backToDiscover: string;
      backToHome: string;
    };
    investigate: {
      eyebrow: string;
      title: string;
      subtitle: string;
      description: string;
      backToDiscover: string;
      backToHome: string;
    };
  };
}

export const DISCOVER_COPY: Record<Language, DiscoverCopy> = {
  ar: {
    header: {
      subtitle: '01 · وهم الأغلبية (Majority Illusion) — كم هم حقاً؟',
      stepperAriaLabel: 'مراحل التجربة الأولى',
      steps: {
        discover: '01 · اكتشف',
        explore: '02 · جرّب',
        investigate: '03 · حلّل',
      },
    },
    stage: {
      eyebrow: 'EXPERIMENT 01 · STAGE 01 / DISCOVER',
      beatCounterPrefix: 'اللقطة',
      beatCounterOf: 'من',
      skipToExplore: 'تجاوز إلى التجربة',
      youLabel: 'أنت',
      legend: {
        beat1You: 'أنت',
        beat1Active: 'مؤيدون',
        beat1Inactive: 'غير مؤيدين',
        you: 'أنت (0)',
        active: 'مؤيدون (10%)',
        inactive: 'غير مؤيدين (90%)',
        localMajority: 'أغلبية محلية (>50%)',
        hubEdge: 'روابط العقد المحورية',
      },
      canvasAriaLabels: {
        beat1: 'شبكة دائرتك المباشرة: عقدة أنت في المركز محاطة بستة أشخاص، خمسة منهم باللون الطيني النشط وواحد باللون الرمادي غير النشط',
        beat2: 'تكبير عكسي يكشف الشبكة الكاملة المكونة من 100 شخص، حيث يظهر 10 فقط باللون الطيني النشط و90 باللون الرمادي غير النشط',
        beat3: 'الشبكة الكاملة تبرز الروابط الصادرة من العقد المحورية باللون الأخضر وحلقات الأغلبية المحلية باللون الذهبي حول العقد المتأثرة',
      },
      beat1: {
        headline:
          'في دائرة علاقاتك المباشرة، 5 من أصل 6 أشخاص يتبنون هذا الرأي. كم تقدر نسبة المؤيدين في المجتمع كله؟',
        sliderAriaLabel: 'تقدير نسبة المؤيدين في المجتمع كله من 0% إلى 100%',
        estimateLabel: 'تقديرك المبدئي',
        cta: 'اكشف الشبكة الكاملة',
      },
      beat2: {
        yourEstimateLabel: 'تقديرك',
        actualPrevalenceLabel: 'الانتشار الحقيقي',
        gapLabel: 'الفارق',
        explanation:
          'شاهدتَ عينة محلية منحازة ببنية العلاقات: رغم أن 83% من دائرتك المباشرة (5 من 6) يتبنون هذا الرأي، فإن 10% فقط من المجتمع كله يتبنونه فعلياً.',
        cta: 'كيف حدث ذلك؟',
      },
      beat3: {
        headline: 'كيف استطاع 10 أشخاص فقط أن يشكّلوا أغلبية في دوائر كثيرة؟',
        prompt:
          'السر ليس في عدد المؤيدين، بل في مواقعهم داخل شبكة العلاقات. انتقل الآن لتغيير توزيعهم وملاحظة الفرق بنفسك.',
        cta: 'جرّب بنفسك',
      },
      tabs: [
        { beat: 1, number: '01', label: 'الدائرة المحلية' },
        { beat: 2, number: '02', label: 'الانكشاف الكلي (10%)' },
        { beat: 3, number: '03', label: 'السؤال المحوري' },
      ],
    },
    explainer: {
      heading: 'فهم الظاهرة ببساطة',
      items: [
        {
          number: '01',
          title: 'ما الظاهرة؟',
          body: 'وهم الأغلبية (Majority Illusion): ظاهرة تجعل رأياً نادراً يبدو وكأنه رأي الأغلبية داخل دوائر الأصدقاء، رغم أنه أقلية في الشبكة الكاملة.',
        },
        {
          number: '02',
          title: 'لماذا تحدث؟',
          body: 'دور العقد المحورية (Hubs): عندما يتبنى الأشخاص الأكثر اتصالاً فكرة معينة، فإنهم يظهرون في دوائر عدد كبير من المستخدمين في وقت واحد.',
        },
        {
          number: '03',
          title: 'أين نراها؟',
          body: 'في النقاشات الرقمية، والترندات، وتكوين الانطباع العام حول «الرأي السائد» عبر منصات التواصل الاجتماعي.',
        },
      ],
    },
    bridge: {
      label: 'انتقل إلى التجربة التفاعلية (EXPLORE)',
    },
    stagePlaceholders: {
      explore: {
        eyebrow: '02 · EXPLORE',
        title: 'جرّب بنفسك — محاكاة وهم الأغلبية',
        subtitle: 'التحكم في توزيع العقد المحورية والانتشار',
        description:
          'مساحة التجربة التفاعلية الكاملة قيد التجهيز في المرحلة القادمة من المنصة، مع الاحتفاظ بتقديرك المبدئي.',
        backToDiscover: 'العودة إلى مرحلة الاكتشاف',
        backToHome: 'العودة للرئيسية',
      },
      investigate: {
        eyebrow: '03 · INVESTIGATE',
        title: 'حلّل — المختبر العلمي والمؤشرات',
        subtitle: 'قياس تأثير التمركز وبنية الشبكة',
        description:
          'مختبر التحليل العلمي ووضع المحاضرة (Instructor Mode) قيد التجهيز في المرحلة القادمة من المنصة.',
        backToDiscover: 'العودة إلى مرحلة الاكتشاف',
        backToHome: 'العودة للرئيسية',
      },
    },
  },
  en: {
    header: {
      subtitle: '01 · Majority Illusion — How Many Are They Really?',
      stepperAriaLabel: 'Experiment 01 stages',
      steps: {
        discover: '01 · Discover',
        explore: '02 · Explore',
        investigate: '03 · Investigate',
      },
    },
    stage: {
      eyebrow: 'EXPERIMENT 01 · STAGE 01 / DISCOVER',
      beatCounterPrefix: 'Beat',
      beatCounterOf: 'of',
      skipToExplore: 'Skip to Experiment',
      youLabel: 'You',
      legend: {
        beat1You: 'You',
        beat1Active: 'Supporters',
        beat1Inactive: 'Non-supporters',
        you: 'You (0)',
        active: 'Supporters (10%)',
        inactive: 'Non-supporters (90%)',
        localMajority: 'Local majority (>50%)',
        hubEdge: 'Hub connections',
      },
      canvasAriaLabels: {
        beat1: 'Immediate circle network: You node in the center connected to 6 neighbors, 5 active in terracotta and 1 inactive in gray',
        beat2: 'Zoom-out revealing the full 100-node network where only 10 nodes are active in terracotta and 90 are inactive in gray',
        beat3: 'Full 100-node network highlighting active hub edges in sage and local majority rings in ochre around affected nodes',
      },
      beat1: {
        headline:
          'In your immediate circle, 5 out of 6 people hold this opinion. What percentage of the entire society do you estimate supports it?',
        sliderAriaLabel: 'Estimate percentage of supporters across the entire society from 0% to 100%',
        estimateLabel: 'Your estimate',
        cta: 'Reveal Full Network',
      },
      beat2: {
        yourEstimateLabel: 'Your Estimate',
        actualPrevalenceLabel: 'Actual Prevalence',
        gapLabel: 'Difference',
        explanation:
          'You observed a locally biased sample shaped by network structure: even though 83% of your immediate circle (5 of 6) hold this view, only 10% of the entire society actually does.',
        cta: 'How Did This Happen?',
      },
      beat3: {
        headline: 'How could just 10 people form a local majority across so many circles?',
        prompt:
          'The secret is not how many supporters exist, but where they sit in the network. Step into the simulation to rearrange them yourself.',
        cta: 'Try It Yourself',
      },
      tabs: [
        { beat: 1, number: '01', label: 'Local Circle' },
        { beat: 2, number: '02', label: 'Full Reveal (10%)' },
        { beat: 3, number: '03', label: 'Core Question' },
      ],
    },
    explainer: {
      heading: 'Understanding the Phenomenon Simply',
      items: [
        {
          number: '01',
          title: 'What is it?',
          body: "Majority Illusion: A network phenomenon where a globally rare opinion appears as a local majority inside people's friend circles.",
        },
        {
          number: '02',
          title: 'Why does it happen?',
          body: 'The Role of Hubs: When highly connected people adopt an idea, they appear simultaneously inside the circles of many other users.',
        },
        {
          number: '03',
          title: 'Where do we see it?',
          body: 'In digital debates, trending topics, and how people form impressions of "prevailing opinion" across social platforms.',
        },
      ],
    },
    bridge: {
      label: 'Continue to Interactive Simulation (EXPLORE)',
    },
    stagePlaceholders: {
      explore: {
        eyebrow: '02 · EXPLORE',
        title: 'Try It Yourself — Majority Illusion Simulation',
        subtitle: 'Experiment with hub placement and global prevalence',
        description:
          'The full interactive simulation workspace is prepared for the next platform milestone, preserving your initial estimate.',
        backToDiscover: 'Back to Discover',
        backToHome: 'Back to Homepage',
      },
      investigate: {
        eyebrow: '03 · INVESTIGATE',
        title: 'Investigate — Scientific Lab & Metrics',
        subtitle: 'Analyze centrality and network structure effects',
        description:
          'The scientific analysis lab and Instructor Mode are prepared for the next platform milestone.',
        backToDiscover: 'Back to Discover',
        backToHome: 'Back to Homepage',
      },
    },
  },
};
