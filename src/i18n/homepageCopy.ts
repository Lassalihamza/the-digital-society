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
      eyebrow: 'الإصدار الافتتاحي · الدراسة 01',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'تجارب بصرية وتفاعلية لاستكشاف ظواهر الإعلام والمجتمع الرقمي',
      subheadline:
        'ابدأ بالدراسة الافتتاحية المكتملة حول وهم الأغلبية: تجربة تفاعلية مستقلة تجمع الاكتشاف والتجريب والمختبر التعليمي.',
      primaryCta: 'ابدأ التجربة 01',
      secondaryCta: 'كيف تعمل المنصة؟',
      captionLeft: 'A STUDY OF DIGITAL SOCIETY',
      captionRight: 'STUDY 01 · INAUGURAL',
      diagramAriaLabel: 'رسم توضيحي لشبكة علاقات اجتماعية تضم أفراداً مرتبطين بخطوط',
    },
    gallery: {
      sectionTitle: 'التجارب التفاعلية',
      sectionSubtitle: 'INTERACTIVE EXPERIMENTS',
      exp01: {
        eyebrow: 'الإصدار الافتتاحي · الدراسة 01',
        statusBadge: 'LIVE',
        title: 'كم هم حقاً؟',
        subtitle: 'وهم الأغلبية (Majority Illusion)',
        description:
          'دراسة تفاعلية مكتملة بذاتها تستكشف كيف تبدو الأقلية أغلبية محلية بسبب بنية شبكة العلاقات.',
        tags: ['اكتشف · جرّب · حلّل', 'وضع المحاضرة (Instructor Mode)'],
        previewTrueRatioValue: '10%',
        previewTrueRatioLabel: 'انتشار حقيقي توضيحي',
        previewLocalMajorityValue: '68%',
        previewLocalMajorityLabel: 'مع استراتيجية تفعيل المؤثرين',
        ctaLabel: 'ابدأ التجربة',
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
      eyebrow: 'INAUGURAL RELEASE · STUDY 01',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'Visual & interactive experiments exploring digital media and society',
      subheadline:
        'Begin with the complete inaugural study of the Majority Illusion: a self-contained interactive experience spanning discovery, exploration, and a teaching lab.',
      primaryCta: 'Start Experiment 01',
      secondaryCta: 'How the platform works',
      captionLeft: 'A STUDY OF DIGITAL SOCIETY',
      captionRight: 'STUDY 01 · INAUGURAL',
      diagramAriaLabel: 'Editorial illustration of an interconnected social network of people',
    },
    gallery: {
      sectionTitle: 'Interactive Experiments',
      sectionSubtitle: 'INTERACTIVE EXPERIMENTS',
      exp01: {
        eyebrow: 'INAUGURAL RELEASE · STUDY 01',
        statusBadge: 'LIVE',
        title: 'How Many Are They Really?',
        subtitle: 'The Majority Illusion',
        description:
          'A complete, self-contained interactive study of how network structure can make a small minority appear as a local majority.',
        tags: ['Discover · Explore · Investigate', 'Instructor Mode'],
        previewTrueRatioValue: '10%',
        previewTrueRatioLabel: 'Illustrative true prevalence',
        previewLocalMajorityValue: '68%',
        previewLocalMajorityLabel: 'under Hubs activation',
        ctaLabel: 'Start Experiment',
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
      title: 'How Many Are They Really?',
      subtitle: 'The Majority Illusion',
      description:
        'The interactive visual storytelling module for Experiment 01 is prepared for the next platform milestone.',
      backToHome: 'Back to Homepage',
    },
  },
};
