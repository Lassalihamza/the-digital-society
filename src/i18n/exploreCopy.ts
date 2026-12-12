import type { Language } from '../types/platform';

export interface ExploreCopy {
  kpi: {
    actualPrevalenceLabel: string;
    actualPrevalenceSub: (activeCount: number) => string;
    localMajorityLabel: string;
    localMajoritySub: (majorityCount: number) => string;
  };
  canvas: {
    eyebrow: string;
    resetLabel: string;
    hintCompare: string;
    hintChallenge: string;
    svgAriaLabel: string;
    nodeTooltip: (id: number, degree: number) => string;
    nodeAriaLabel: (params: {
      id: number;
      isActive: boolean;
      degree: number;
      activeNeighbors: number;
      localExposurePct: number;
    }) => string;
    legend: {
      active: (count: number) => string;
      inactive: (count: number) => string;
      localMajority: string;
      selectedUser: (nodeId: number | null) => string;
    };
  };
  controls: {
    tabsAriaLabel: string;
    quickCompareTab: string;
    challengeTab: string;
    quickCompare: {
      randomBtn: string;
      hubsBtn: string;
      hubsFlipPrompt: string;
      insightCaption: string;
      mediaImpactHigh: string;
      mediaImpactLow: string;
    };
    challenge: {
      voicesUsedLabel: string;
      goalBadge: string;
      progressLabel: (pct: number) => string;
      successMessage: (majorityPct: number, activeCount: number) => string;
      exhaustedMessage: (majorityPct: number) => string;
      tryAgainBtn: string;
      clearBtn: string;
      showHubSolutionBtn: string;
      limitReachedNotice: string;
    };
  };
  pov: {
    title: string;
    activeStatusTag: string;
    inactiveStatusTag: string;
    closeAriaLabel: string;
    emptyPrompt: string;
    radialAriaLabel: (nodeId: number, activeNeighbors: number, degree: number) => string;
    stats: {
      connections: string;
      active: string;
      localExposure: string;
    };
    interpretation: (
      degree: number,
      activeNeighbors: number,
      pct: number,
      hasLocalMajority: boolean,
    ) => string;
    snapshotTitle: string;
    activeExposureCard: string;
    neutralExposureCard: string;
    snapshotDisclaimer: string;
  };
  bridge: {
    prompt: string;
    ctaLabel: string;
  };
}

export const EXPLORE_COPY: Record<Language, ExploreCopy> = {
  ar: {
    kpi: {
      actualPrevalenceLabel: 'الانتشار الحقيقي (Actual Prevalence)',
      actualPrevalenceSub: (activeCount) => `${activeCount} / 100 مستخدم`,
      localMajorityLabel: 'التعرض لأغلبية محلية (Local Majority Exposure)',
      localMajoritySub: (majorityCount) =>
        `${majorityCount} / 100 يرون >50% مؤيدين حولهم`,
    },
    canvas: {
      eyebrow: 'EXPERIMENT 01 · STAGE 02 / EXPLORE',
      resetLabel: 'إعادة ضبط (Reset)',
      hintCompare: 'انقر على أي شخص في الشبكة لمعاينة دائرته الاجتماعية (POV Mode).',
      hintChallenge:
        'انقر على العقد لتفعيل أو إلغاء تفعيل حتى 10 أشخاص، وحاول إقناع أكثر من 50% من الشبكة.',
      svgAriaLabel:
        'رسم تفاعلي لشبكة اجتماعية مكونة من 100 شخص يوضح العقد المؤيدة والعقد المحورية والأغلبية المحلية',
      nodeTooltip: (id, degree) => `شخص #${id} · ${degree} اتصالات`,
      nodeAriaLabel: ({ id, isActive, degree, activeNeighbors, localExposurePct }) =>
        `المستخدم رقم ${id}، ${isActive ? 'نشط' : 'غير نشط'}، لديه ${degree} اتصالات، ${activeNeighbors} منهم نشطون، التعرض المحلي ${localExposurePct}%`,
      legend: {
        active: (count) => `مؤيدون (${count})`,
        inactive: (count) => `غير مؤيدين (${count})`,
        localMajority: 'أغلبية محلية (>50%)',
        selectedUser: (nodeId) =>
          nodeId !== null ? `الشخص المختار (#${nodeId})` : 'الشخص المختار',
      },
    },
    controls: {
      tabsAriaLabel: 'أوضاع تجربة المحاكاة',
      quickCompareTab: 'المقارنة السريعة',
      challengeTab: 'تحدي الأصوات الـ 10',
      quickCompare: {
        randomBtn: 'توزيع عشوائي (Random)',
        hubsBtn: 'توزيع عبر المؤثرين (Hubs)',
        hubsFlipPrompt: 'جرّب الضغط هنا لمشاهدة انقلاب الإدراك ←',
        insightCaption:
          'أنت لا تزيد عدد المؤيدين، بل تغيّر مواقعهم في شبكة العلاقات.',
        mediaImpactHigh:
          'الأثر الإعلامي: رغم أن المؤيدين 10% فقط، فإن تمركزهم في العقد المحورية جعل 68% من الجمهور يرون هذا الرأي كأغلبية في دوائرهم — وهو ما يفسر كيف تصنع الحملات المنسقة وهماً بالإجماع.',
        mediaImpactLow:
          'الأثر الإعلامي: عندما يتوزع نفس الـ 10% عشوائياً دون تمركز محوري، يظل الرأي ظاهراً كأقلية في أغلب الدوائر المحلية، ولا يتشكل وهم الأغلبية.',
      },
      challenge: {
        voicesUsedLabel: 'الأصوات المستخدمة:',
        goalBadge: 'الهدف: > 50% أغلبية محلية',
        progressLabel: (pct) => `التقدم نحو الهدف: ${pct}% / 50%`,
        successMessage: (majorityPct, activeCount) =>
          `أحسنت! نجحت في جعل ${majorityPct}% من الشبكة يواجهون أغلبية محلية باستخدام ${activeCount} أشخاص فقط عبر اختيار العقد المحورية.`,
        exhaustedMessage: (majorityPct) =>
          `استنفدت الأصوات الـ 10 ووصلت إلى ${majorityPct}% فقط. تلميح: جرّب اختيار الدوائر الأكبر حجماً (الأكثر اتصالاً).`,
        tryAgainBtn: 'حاول مجدداً',
        clearBtn: 'تصفير الاختيارات (Clear)',
        showHubSolutionBtn: 'اعرض الحل عبر المؤثرين',
        limitReachedNotice:
          'وصلت للحد الأقصى (10/10) — انقر على عقدة نشطة لإلغائها أولاً.',
      },
    },
    pov: {
      title: 'عدسة الفرد (POV Mode)',
      activeStatusTag: 'نشط',
      inactiveStatusTag: 'غير نشط',
      closeAriaLabel: 'إغلاق عدسة الفرد',
      emptyPrompt: 'انقر على أي عقدة لفتح عدسة الفرد (POV Mode)',
      radialAriaLabel: (nodeId, activeNeighbors, degree) =>
        `دائرة الجيران للمستخدم #${nodeId}: ${activeNeighbors} من ${degree} اتصالات نشطة`,
      stats: {
        connections: 'الاتصالات',
        active: 'النشطون',
        localExposure: 'التعرض المحلي',
      },
      interpretation: (degree, activeNeighbors, pct, hasLocalMajority) =>
        `لديك ${degree} اتصالات، ${activeNeighbors} منهم يتبنون هذا الرأي (${pct}%). ${
          hasLocalMajority
            ? 'لذلك يبدو هذا الرأي سائداً داخل دائرتك.'
            : 'لذلك لا يشكل هذا الرأي أغلبية داخل دائرتك.'
        }`,
      snapshotTitle: 'لقطة التعرض (Exposure Snapshot)',
      activeExposureCard: 'منشور يتبنى الرأي (أ) · من دائرة اتصالاتك',
      neutralExposureCard: 'محتوى محايد · مواضيع عامة',
      snapshotDisclaimer:
        'محاكاة تعليمية لنسبة التعرض المحلي — لا تمثل خلاصة منصة اجتماعية حقيقية.',
    },
    bridge: {
      prompt: 'هل تريد تغيير بنية الشبكة وتحليل المعادلات العلمية؟',
      ctaLabel: 'انتقل إلى المختبر المتقدم (INVESTIGATE)',
    },
  },
  en: {
    kpi: {
      actualPrevalenceLabel: 'Actual Prevalence',
      actualPrevalenceSub: (activeCount) => `${activeCount} / 100 users`,
      localMajorityLabel: 'Local Majority Exposure',
      localMajoritySub: (majorityCount) =>
        `${majorityCount} / 100 see >50% active neighbors`,
    },
    canvas: {
      eyebrow: 'EXPERIMENT 01 · STAGE 02 / EXPLORE',
      resetLabel: 'Reset',
      hintCompare:
        'Click any person in the network to inspect their local circle (POV Mode).',
      hintChallenge:
        'Click nodes to toggle up to 10 people active, and try to make >50% of the network see a local majority.',
      svgAriaLabel:
        'Interactive 100-node social network graph showing active nodes, hub connections, and local majorities',
      nodeTooltip: (id, degree) => `Person #${id} · ${degree} connections`,
      nodeAriaLabel: ({ id, isActive, degree, activeNeighbors, localExposurePct }) =>
        `User #${id}, ${isActive ? 'active' : 'inactive'}, ${degree} connections, ${activeNeighbors} active, ${localExposurePct}% local exposure`,
      legend: {
        active: (count) => `Supporters (${count})`,
        inactive: (count) => `Non-supporters (${count})`,
        localMajority: 'Local majority (>50%)',
        selectedUser: (nodeId) =>
          nodeId !== null ? `Selected (#${nodeId})` : 'Selected person',
      },
    },
    controls: {
      tabsAriaLabel: 'Simulation modes',
      quickCompareTab: 'Quick Compare',
      challengeTab: '10-Voices Challenge',
      quickCompare: {
        randomBtn: 'Random Distribution',
        hubsBtn: 'Hub Distribution',
        hubsFlipPrompt: 'Click here to see perception flip →',
        insightCaption:
          'You are not increasing the number of supporters—only changing where they sit in the network.',
        mediaImpactHigh:
          'Media Impact: Although supporters are only 10%, concentrating them in central hubs makes 68% of the network see this view as a local majority—explaining how coordinated campaigns create an illusion of consensus.',
        mediaImpactLow:
          'Media Impact: When the same 10% are distributed randomly without hub concentration, the opinion remains visible as a minority across most local circles.',
      },
      challenge: {
        voicesUsedLabel: 'Voices Used:',
        goalBadge: 'Goal: > 50% Local Majority',
        progressLabel: (pct) => `Progress toward goal: ${pct}% / 50%`,
        successMessage: (majorityPct, activeCount) =>
          `Well done! You made ${majorityPct}% of the network experience a local majority using just ${activeCount} people by targeting central hubs.`,
        exhaustedMessage: (majorityPct) =>
          `You used all 10 voices and reached ${majorityPct}%. Hint: try selecting the largest circles (most connected hubs).`,
        tryAgainBtn: 'Try Again',
        clearBtn: 'Clear Selection',
        showHubSolutionBtn: 'Show Hub Solution',
        limitReachedNotice:
          'Maximum 10/10 voices reached — click an active node to deselect it first.',
      },
    },
    pov: {
      title: 'Individual Lens (POV Mode)',
      activeStatusTag: 'Active',
      inactiveStatusTag: 'Inactive',
      closeAriaLabel: 'Close Individual Lens',
      emptyPrompt: 'Click any node to open Individual Lens (POV Mode)',
      radialAriaLabel: (nodeId, activeNeighbors, degree) =>
        `Immediate circle for User #${nodeId}: ${activeNeighbors} of ${degree} connections active`,
      stats: {
        connections: 'Connections',
        active: 'Active',
        localExposure: 'Local Exposure',
      },
      interpretation: (degree, activeNeighbors, pct, hasLocalMajority) =>
        `You have ${degree} connections, ${activeNeighbors} of whom hold this opinion (${pct}%). ${
          hasLocalMajority
            ? 'Thus, this opinion appears dominant in your circle.'
            : 'Thus, this opinion is not a majority in your circle.'
        }`,
      snapshotTitle: 'Exposure Snapshot',
      activeExposureCard: 'Post supporting Opinion A · From your circle',
      neutralExposureCard: 'Neutral content · General topics',
      snapshotDisclaimer:
        'Educational simulation of local exposure rate — does not represent a real social media feed.',
    },
    bridge: {
      prompt: 'Want to change network topology and inspect the scientific equations?',
      ctaLabel: 'Continue to Advanced Lab (INVESTIGATE)',
    },
  },
};
