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
      previewTrueRatioValue: string;
      previewTrueRatioLabel: string;
      previewLocalMajorityValue: string;
      previewLocalMajorityLabel: string;
      ctaLabel: string;
    };
    exp02: {
      eyebrow: string;
      statusBadge: string;
      title: string;
      englishTerm: string;
      teaser: string;
      footerStatus: string;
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
      eyebrow: 'INTERACTIVE MEDIA EXPERIENCES',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'تجارب بصرية وتفاعلية لاستكشاف ظواهر الإعلام والمجتمع الرقمي',
      subheadline:
        'اكتشف الظواهر التي تشكّل عالمنا الرقمي. شاهدها، جرّبها بنفسك، وحلّل الآليات التي تقف خلفها.',
      primaryCta: 'ابدأ التجربة 01',
      secondaryCta: 'كيف تعمل المنصة؟',
      captionLeft: 'A STUDY OF DIGITAL SOCIETY',
      captionRight: '01 / 02',
      diagramAriaLabel: 'رسم توضيحي لشبكة علاقات اجتماعية تضم أفراداً مرتبطين بخطوط',
    },
    gallery: {
      sectionTitle: 'التجارب التفاعلية',
      sectionSubtitle: 'INTERACTIVE EXPERIMENTS',
      exp01: {
        eyebrow: 'EXPERIMENT 01 · متاحة الآن',
        statusBadge: 'LIVE',
        title: 'كم هم حقاً؟',
        subtitle: 'وهم الأغلبية (Majority Illusion)',
        description:
          'كيف يمكن لأقلية صغيرة أن تبدو أغلبية محلية بسبب بنية شبكة العلاقات؟',
        tags: ['اكتشف · جرّب · حلّل', 'وضع المحاضرة (Instructor Mode)'],
        previewTrueRatioValue: '10%',
        previewTrueRatioLabel: 'انتشار حقيقي توضيحي',
        previewLocalMajorityValue: '?',
        previewLocalMajorityLabel: 'الأغلبية المحلية',
        ctaLabel: 'ابدأ التجربة',
      },
      exp02: {
        eyebrow: 'EXPERIMENT 02',
        statusBadge: 'قريباً',
        title: 'لولب الصمت',
        englishTerm: 'Spiral of Silence',
        teaser: 'ماذا يحدث عندما يقرر من يظن نفسه أقلية أن يصمت؟',
        footerStatus: 'غير متاحة حالياً',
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
      title: 'كم هم حقاً؟',
      subtitle: 'وهم الأغلبية (Majority Illusion)',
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
      eyebrow: 'INTERACTIVE MEDIA EXPERIENCES',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'Visual & interactive experiments exploring digital media and society',
      subheadline:
        'Discover the phenomena shaping our digital world. Witness them, test them yourself, and analyze the mechanisms behind them.',
      primaryCta: 'Start Experiment 01',
      secondaryCta: 'How the platform works',
      captionLeft: 'A STUDY OF DIGITAL SOCIETY',
      captionRight: '01 / 02',
      diagramAriaLabel: 'Editorial illustration of an interconnected social network of people',
    },
    gallery: {
      sectionTitle: 'Interactive Experiments',
      sectionSubtitle: 'INTERACTIVE EXPERIMENTS',
      exp01: {
        eyebrow: 'EXPERIMENT 01 · AVAILABLE NOW',
        statusBadge: 'LIVE',
        title: 'How Many Are They Really?',
        subtitle: 'The Majority Illusion',
        description:
          'How can a small 10% minority appear as a local majority depending on network structure?',
        tags: ['Discover · Explore · Investigate', 'Instructor Mode'],
        previewTrueRatioValue: '10%',
        previewTrueRatioLabel: 'Illustrative true prevalence',
        previewLocalMajorityValue: '?',
        previewLocalMajorityLabel: 'Local majority',
        ctaLabel: 'Start Experiment',
      },
      exp02: {
        eyebrow: 'EXPERIMENT 02',
        statusBadge: 'Coming Soon',
        title: 'Spiral of Silence',
        englishTerm: 'Spiral of Silence',
        teaser:
          'What happens when people who perceive themselves as a minority choose silence?',
        footerStatus: 'Currently unavailable',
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
      title: 'How Many Are They Really?',
      subtitle: 'The Majority Illusion',
      description:
        'The interactive visual storytelling module for Experiment 01 is prepared for the next platform milestone.',
      backToHome: 'Back to Homepage',
    },
  },
};
