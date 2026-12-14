import type { Language } from '../types/platform';

export interface HomepageCopy {
  header: {
    wordmark: string;
    subtitleDesktop: string;
    subtitleMobile: string;
    methodologyLink: string;
    langToggleAriaLabel: string;
    arLabel: string;
    enLabel: string;
  };
  hero: {
    eyebrow: string;
    brandTitle: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    captionLeft: string;
    captionRight: string;
    diagramAriaLabel: string;
  };
  gallery: {
    sectionTitle: string;
    sectionSubtitle: string;
    exp01: {
      eyebrow: string;
      statusBadge: string;
      title: string;
      subtitle: string;
      description: string;
      tags: readonly string[];
      pillarsHeading: string;
      pillars: readonly {
        id: 'theory' | 'lab' | 'applied' | 'references';
        code: string;
        label: string;
      }[];
      previewTrueRatioValue: string;
      previewTrueRatioLabel: string;
      previewLocalMajorityValue: string;
      previewLocalMajorityLabel: string;
      ctaLabel: string;
    };
    exp02: {
      roadmapLabel: string;
      title: string;
      englishTerm: string;
      teaser: string;
    };
  };
  philosophy: {
    sectionTitle: string;
    stages: readonly {
      number: string;
      code: string;
      title: string;
      description: string;
    }[];
  };
  methodology: {
    eyebrow: string;
    title: string;
    body: string;
  };
  footer: {
    brand: string;
    linkedinLabel: string;
    linkedinHref: string;
    githubLabel: string;
    githubHref: string;
    version: string;
  };
  error: {
    title: string;
    message: string;
    retryLabel: string;
  };
  placeholder: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    backToHome: string;
  };
}

export const HOMEPAGE_COPY: Record<Language, HomepageCopy> = {
  ar: {
    header: {
      wordmark: 'THE DIGITAL SOCIETY',
      subtitleDesktop: 'المجتمع الرقمي · Interactive Media Experiences',
      subtitleMobile: 'المجتمع الرقمي',
      methodologyLink: 'عن المنصة والمنهجية',
      langToggleAriaLabel: 'تبديل اللغة',
      arLabel: 'AR',
      enLabel: 'EN',
    },
    hero: {
      eyebrow: 'علوم الإعلام والاتصال · الدراسة الافتتاحية 01',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'مختبر تفاعلي وتأصيل أكاديمي لظواهر الإعلام والمجتمع الرقمي',
      subheadline:
        'منصة متكاملة في علوم الإعلام والاتصال تجمع التأصيل النظري، والمختبر التفاعلي، والدليل التطبيقي الإجرائي، والمراجع العلمية المحكّمة — بدءاً بالدراسة المكتملة حول «وهم الأغلبية».',
      primaryCta: 'ابدأ الدراسة 01',
      secondaryCta: '02 · المختبر التفاعلي',
      captionLeft: 'MEDIA & COMMUNICATION STUDIES',
      captionRight: 'STUDY 01 · INAUGURAL',
      diagramAriaLabel: 'رسم توضيحي لشبكة علاقات اجتماعية تضم أفراداً مرتبطين بخطوط',
    },
    gallery: {
      sectionTitle: 'الدراسة الافتتاحية والأجندة البحثية',
      sectionSubtitle: 'INAUGURAL STUDY & RESEARCH AGENDA',
      exp01: {
        eyebrow: 'الإصدار الافتتاحي · الدراسة 01',
        statusBadge: 'LIVE',
        title: 'وهم الأغلبية',
        subtitle: '«كم هم حقاً؟»',
        description:
          'دراسة علمية متكاملة في علوم الإعلام والاتصال تستكشف كيف تبدو الأقلية أغلبية محلية مهيمنة بفعل بنية الشبكة ومراكز التأثير.',
        tags: ['4 ركائز أكاديمية متكاملة', 'وضع المحاضرة (Instructor Mode)'],
        pillarsHeading: 'ركائز الدراسة 01 (المسار الأكاديمي الكامل):',
        pillars: [
          { id: 'theory', code: '01', label: 'التأصيل النظري' },
          { id: 'lab', code: '02', label: 'المختبر التفاعلي' },
          { id: 'applied', code: '03', label: 'الدليل التطبيقي' },
          { id: 'references', code: '04', label: 'المراجع (6)' },
        ],
        previewTrueRatioValue: '10%',
        previewTrueRatioLabel: 'انتشار حقيقي توضيحي',
        previewLocalMajorityValue: '68%',
        previewLocalMajorityLabel: 'مع استراتيجية تفعيل المؤثرين',
        ctaLabel: 'ابدأ الدراسة 01',
      },
      exp02: {
        roadmapLabel: 'الأجندة البحثية القادمة',
        title: '02 · لولب الصمت',
        englishTerm: 'Spiral of Silence',
        teaser: 'دراسة قادمة حول أثر تصوّر الرأي السائد في قرار الأفراد بالتعبير أو الصمت.',
      },
    },
    philosophy: {
      sectionTitle: 'من الاكتشاف إلى الفهم',
      stages: [
        {
          number: '01',
          code: 'DISCOVER',
          title: 'اكتشف',
          description: 'شاهد الظاهرة وافهم مفارقتها من خلال السرد البصري.',
        },
        {
          number: '02',
          code: 'EXPLORE',
          title: 'جرّب',
          description: 'غيّر المتغيرات واكتشف النتائج بنفسك دون حواجز تقنية.',
        },
        {
          number: '03',
          code: 'INVESTIGATE',
          title: 'حلّل',
          description:
            'اختبر الفرضيات، راقب المؤشرات العلمية، أو فعّل وضع المحاضرة (Instructor Mode).',
        },
      ],
    },
    methodology: {
      eyebrow: 'METHODOLOGY & EDUCATIONAL SCOPE',
      title: 'تجارب مبنية على البحث العلمي',
      body: 'محاكاة تعليمية قابلة لإعادة الإنتاج، تستند إلى أبحاث محكّمة، ومنها Lerman, Yan & Wu (2016). لا تتعقب مستخدمين حقيقيين ولا تتنبأ بسلوك مجتمع واقعي.',
    },
    footer: {
      brand: 'THE DIGITAL SOCIETY',
      linkedinLabel: 'LinkedIn',
      linkedinHref: 'https://www.linkedin.com/in/hamza-lassali',
      githubLabel: 'GitHub',
      githubHref: 'https://github.com/Lassalihamza',
      version: 'v1.0',
    },
    error: {
      title: 'تعذّر تحميل بيانات التجارب',
      message: 'حدث خلل مؤقت أثناء تهيئة التجارب التفاعلية. يمكنك إعادة المحاولة لاستكمال التصفح.',
      retryLabel: 'إعادة المحاولة',
    },
    placeholder: {
      eyebrow: '01 · DISCOVER',
      title: 'وهم الأغلبية',
      subtitle: 'كم هم حقاً؟',
      description:
        'صفحة السرد التفاعلي والاستكشاف البصري للتجربة 01 قيد التجهيز في المرحلة القادمة من المنصة.',
      backToHome: 'العودة للرئيسية',
    },
  },
  en: {
    header: {
      wordmark: 'THE DIGITAL SOCIETY',
      subtitleDesktop: 'Interactive Media Experiences',
      subtitleMobile: 'Interactive Media',
      methodologyLink: 'About & Methodology',
      langToggleAriaLabel: 'Switch language',
      arLabel: 'AR',
      enLabel: 'EN',
    },
    hero: {
      eyebrow: 'MEDIA & COMMUNICATION STUDIES · STUDY 01',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'Interactive labs & academic studies for digital media and society',
      subheadline:
        'An integrated Media & Communication Studies platform uniting theoretical grounding, interactive simulations, operational research guides, and peer-reviewed references—starting with the Majority Illusion.',
      primaryCta: 'Start Study 01',
      secondaryCta: '02 · Interactive Lab',
      captionLeft: 'MEDIA & COMMUNICATION STUDIES',
      captionRight: 'STUDY 01 · INAUGURAL',
      diagramAriaLabel: 'Editorial illustration of an interconnected social network of people',
    },
    gallery: {
      sectionTitle: 'Inaugural Study & Research Agenda',
      sectionSubtitle: 'INAUGURAL STUDY & RESEARCH AGENDA',
      exp01: {
        eyebrow: 'INAUGURAL RELEASE · STUDY 01',
        statusBadge: 'LIVE',
        title: 'Majority Illusion',
        subtitle: '“How Many Are They Really?”',
        description:
          'A complete Media & Communication Studies module examining how network hubs make a small minority appear as a dominant local majority.',
        tags: ['4 Integrated Academic Pillars', 'Instructor Mode'],
        pillarsHeading: 'Study 01 Four-Pillar Roadmap:',
        pillars: [
          { id: 'theory', code: '01', label: 'Theoretical Framework' },
          { id: 'lab', code: '02', label: 'Interactive Lab' },
          { id: 'applied', code: '03', label: 'Applied Guide' },
          { id: 'references', code: '04', label: 'Sources (6)' },
        ],
        previewTrueRatioValue: '10%',
        previewTrueRatioLabel: 'Illustrative true prevalence',
        previewLocalMajorityValue: '68%',
        previewLocalMajorityLabel: 'under Hubs activation',
        ctaLabel: 'Start Study 01',
      },
      exp02: {
        roadmapLabel: 'UPCOMING RESEARCH ROADMAP',
        title: '02 · Spiral of Silence',
        englishTerm: 'Spiral of Silence',
        teaser:
          'A planned study on how perceptions of prevailing opinion shape people’s decisions to speak or remain silent.',
      },
    },
    philosophy: {
      sectionTitle: 'From Discovery to Understanding',
      stages: [
        {
          number: '01',
          code: 'DISCOVER',
          title: 'Discover',
          description:
            'Witness the phenomenon and its paradox through interactive visual storytelling.',
        },
        {
          number: '02',
          code: 'EXPLORE',
          title: 'Explore',
          description:
            'Manipulate variables and observe the outcomes yourself with zero technical barriers.',
        },
        {
          number: '03',
          code: 'INVESTIGATE',
          title: 'Investigate',
          description:
            'Test hypotheses, inspect scientific metrics, or launch Instructor Mode.',
        },
      ],
    },
    methodology: {
      eyebrow: 'METHODOLOGY & EDUCATIONAL SCOPE',
      title: 'Experiments grounded in scientific research',
      body: 'Reproducible educational simulations grounded in peer-reviewed research, including Lerman, Yan & Wu (2016). They do not track real users or predict real-world community behavior.',
    },
    footer: {
      brand: 'THE DIGITAL SOCIETY',
      linkedinLabel: 'LinkedIn',
      linkedinHref: 'https://www.linkedin.com/in/hamza-lassali',
      githubLabel: 'GitHub',
      githubHref: 'https://github.com/Lassalihamza',
      version: 'v1.0',
    },
    error: {
      title: 'Unable to load experiments',
      message: 'A temporary issue occurred while initializing the interactive experiments. Please retry.',
      retryLabel: 'Retry',
    },
    placeholder: {
      eyebrow: '01 · DISCOVER',
      title: 'Majority Illusion',
      subtitle: 'How Many Are They Really?',
      description:
        'The interactive visual storytelling module for Experiment 01 is prepared for the next platform milestone.',
      backToHome: 'Back to Homepage',
    },
  },
};
