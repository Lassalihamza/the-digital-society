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
    note: string;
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
  error: {
    title: string;
    message: string;
    retryLabel: string;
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
      eyebrow: 'علوم الإعلام والاتصال · أربع دراسات تفاعلية',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'ما تراه على الشاشة ليس المجتمع. هنا تكتشف الفرق بنفسك.',
      subheadline:
        'أربع ظواهر في الإعلام الرقمي: وهم الأغلبية، ولولب الصمت، وأثر الحقيقة الوهمية، والانتقاء الخوارزمي. لكل منها تأصيل نظري موثّق، ومختبر تجرّبه بيدك، ودليل يساعدك على توظيفها في بحثك.',
      primaryCta: 'ابدأ بوهم الأغلبية',
      secondaryCta: 'شارك في تجربة من دقيقتين',
      captionLeft: 'MEDIA & COMMUNICATION STUDIES',
      captionRight: 'STUDIES 01–04',
      diagramAriaLabel: 'رسم توضيحي لشبكة علاقات اجتماعية تضم أفراداً مرتبطين بخطوط',
    },
    gallery: {
      sectionTitle: 'الدراسات الأربع',
      sectionSubtitle: 'FOUR STUDIES, THREE PILLARS EACH',
      note: 'الأرقام على البطاقات من الإعدادات الافتراضية لكل مختبر. وهي نتائج محاكاة، لا قياسات لمجتمع حقيقي.',
    },
    philosophy: {
      sectionTitle: 'كيف تُبنى كل دراسة',
      stages: [
        {
          number: '1',
          code: 'THEORY',
          title: 'التأصيل النظري',
          description:
            'المفهوم بمصطلحات علوم الإعلام والاتصال، وجذوره، وحدود أدلته. كل فقرة استشهاد تقود إلى مصدرها.',
        },
        {
          number: '2',
          code: 'LAB',
          title: 'المختبر التفاعلي',
          description:
            'تتوقع، ثم تجرّب، ثم تقارن. وللعرض في القاعة، تضم الدراسة الأولى وضع المحاضرة (Instructor Mode).',
        },
        {
          number: '3',
          code: 'APPLIED',
          title: 'الدليل التطبيقي',
          description:
            'من المفهوم إلى مؤشر يُقاس: صياغات مقارنة، ومصفوفة إجرائية، ودراسة حالة، وورقة عمل لرسالتك.',
        },
      ],
    },
    methodology: {
      eyebrow: 'المنهجية والنطاق التعليمي',
      title: 'تجارب مبنية على البحث العلمي',
      body: 'محاكاة تعليمية قابلة لإعادة الإنتاج، تستند إلى أبحاث محكّمة، ومنها Lerman, Yan & Wu (2016). لا تتعقب مستخدمين حقيقيين ولا تتنبأ بسلوك مجتمع واقعي.',
    },
    error: {
      title: 'تعذّر تحميل بيانات التجارب',
      message: 'حدث خلل مؤقت أثناء تهيئة التجارب التفاعلية. يمكنك إعادة المحاولة لاستكمال التصفح.',
      retryLabel: 'إعادة المحاولة',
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
      eyebrow: 'MEDIA & COMMUNICATION STUDIES · FOUR INTERACTIVE STUDIES',
      brandTitle: 'THE DIGITAL SOCIETY',
      headline: 'What you see on screen is not society. Find out the difference for yourself.',
      subheadline:
        'Four digital-media phenomena: the Majority Illusion, the Spiral of Silence, the Illusory Truth Effect and Algorithmic Curation. Each has a cited theoretical chapter, a lab you run yourself, and a guide to using it in your own research.',
      primaryCta: 'Start with the Majority Illusion',
      secondaryCta: 'Take part in a two-minute experiment',
      captionLeft: 'MEDIA & COMMUNICATION STUDIES',
      captionRight: 'STUDIES 01–04',
      diagramAriaLabel: 'Editorial illustration of an interconnected social network of people',
    },
    gallery: {
      sectionTitle: 'The Four Studies',
      sectionSubtitle: 'FOUR STUDIES, THREE PILLARS EACH',
      note: 'Numbers on the cards come from each lab’s default settings. They are simulation results, not measurements of a real society.',
    },
    philosophy: {
      sectionTitle: 'How Each Study Is Built',
      stages: [
        {
          number: '1',
          code: 'THEORY',
          title: 'Theoretical Framework',
          description:
            'The concept in the terms of media and communication studies, its roots, and the limits of its evidence. Every citation leads to its source.',
        },
        {
          number: '2',
          code: 'LAB',
          title: 'Interactive Lab',
          description:
            'You predict, try, then compare. For lecture halls, Study 01 also has an Instructor Mode.',
        },
        {
          number: '3',
          code: 'APPLIED',
          title: 'Applied Guide',
          description:
            'From concept to measurable indicator: contrasted drafts, an operational matrix, a case study, and a worksheet for your own thesis.',
        },
      ],
    },
    methodology: {
      eyebrow: 'METHODOLOGY & EDUCATIONAL SCOPE',
      title: 'Experiments grounded in scientific research',
      body: 'Reproducible educational simulations grounded in peer-reviewed research, including Lerman, Yan & Wu (2016). They do not track real users or predict real-world community behavior.',
    },
    error: {
      title: 'Unable to load experiments',
      message: 'A temporary issue occurred while initializing the interactive experiments. Please retry.',
      retryLabel: 'Retry',
    },
  },
};
