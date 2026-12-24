import type { Language } from '../types/platform';

export interface GlobalChromeCopy {
  header: {
    navAriaLabel: string;
    studyNavAriaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    subtitleHomeInfo: string;
    subtitleExperiment: string;
    navItems: {
      home: string;
      studies: string;
      references: string;
      about: string;
    };
  };
  footer: {
    brand: string;
    mission: string;
    badge: string;
    colExperimentsTitle: string;
    colExperimentsLinks: {
      theory: string;
      discover: string;
      explore: string;
      investigate: string;
      applied: string;
      instructor: string;
      references: string;
    };
    upcomingLabel: string;
    colInfoTitle: string;
    colInfoLinks: {
      about: string;
      methodology: string;
      terms: string;
      privacy: string;
    };
    creatorCredit: string;
    githubLabel: string;
    linkedinLabel: string;
    copyright: string;
    bottomMeta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    missionHeading: string;
    missionParagraphs: readonly string[];
    creatorHeading: string;
    creatorBody: string;
    githubCta: string;
    linkedinCta: string;
    groundingHeading: string;
    groundingCitation: string;
    groundingDisclaimer: string;
    startExpCta: string;
    backHomeCta: string;
  };
  terms: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: readonly {
      number: string;
      heading: string;
      body: string;
    }[];
    backHomeCta: string;
    goPrivacyCta: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: readonly {
      number: string;
      heading: string;
      body: string;
    }[];
    backHomeCta: string;
    goTermsCta: string;
  };
}

export const EDITORIAL_CHROME_COPY: Record<Language, GlobalChromeCopy> = {
  ar: {
    header: {
      navAriaLabel: 'التنقل الرئيسي في المنصة',
      studyNavAriaLabel: 'أقسام الدراسة 01',
      menuOpenLabel: 'فتح قائمة التنقل',
      menuCloseLabel: 'إغلاق قائمة التنقل',
      subtitleHomeInfo: 'المجتمع الرقمي · Interactive Media Experiences',
      subtitleExperiment: 'المجتمع الرقمي · 01 · وهم الأغلبية (Majority Illusion)',
      navItems: {
        home: 'الرئيسية',
        studies: 'الدراسات',
        references: 'قاعدة المصادر',
        about: 'عن المنصة',
      },
    },
    footer: {
      brand: 'THE DIGITAL SOCIETY',
      mission:
        'منصة تفاعلية تحريرية تحوّل نظريات الإعلام الرقمي وتحليل الشبكات الاجتماعية إلى تجارب بصرية قابلة للاستكشاف والتدريس الجامعي.',
      badge: 'v1.0 · Client-Side Educational Lab',
      colExperimentsTitle: 'ركائز الدراسة 01 — وهم الأغلبية',
      colExperimentsLinks: {
        theory: '01 · التأصيل النظري (Theory)',
        discover: '02.1 · اكتشف الظاهرة (Discover)',
        explore: '02.2 · جرّب بنفسك (Explore)',
        investigate: '02.3 · المختبر المتقدم (Investigate)',
        applied: '03 · الدليل التطبيقي (Applied Guide)',
        instructor: 'وضع المحاضرة (Instructor Mode)',
        references: '04 · قاعدة المصادر والمراجع العلمية',
      },
      upcomingLabel: 'الأجندة البحثية القادمة: الدراسة 02 · لولب الصمت',
      colInfoTitle: 'عن المنصة والسياسات',
      colInfoLinks: {
        about: 'عن المنصة والمطوّر',
        methodology: 'المنهجية العلمية',
        terms: 'شروط الاستخدام',
        privacy: 'سياسة الخصوصية',
      },
      creatorCredit: 'تطوير: حمزة (Hamza Lassali)',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyright:
        '© 2026 THE DIGITAL SOCIETY — محاكاة تعليمية مفتوحة لا تتعقب مستخدمين حقيقيين.',
      bottomMeta: 'v1.0 · Lerman, Yan & Wu (2016)',
    },
    about: {
      eyebrow: 'ABOUT PLATFORM & CREATOR',
      title: 'عن المنصة والمطوّر',
      subtitle:
        'جسر بصري وتفاعلي بين نظريات الإعلام الرقمي وتحليل الشبكات الاجتماعية',
      missionHeading: '01 · رسالة المنصة ومنهجها التربوي',
      missionParagraphs: [
        'تعتمد منصة THE DIGITAL SOCIETY منهجاً ثلاثي المراحل (اكتشف ← جرّب ← حلّل) لنقل المتعلم من الصدمة الإدراكية الأولى إلى التجريب المباشر، ثم إلى التفكيك الرياضي والمقارنة العلمية.',
        'تُصمَّم كل تجربة لتكون صالحةً للاستكشاف الفردي وللعرض الصفي التفاعلي (Data Show) دون أي حواجز برمجية أو إعدادات معقدة.',
      ],
      creatorHeading: '02 · عن المطوّر',
      creatorBody:
        'تم تصميم وتطوير منصة THE DIGITAL SOCIETY بواسطة حمزة (Hamza Lassali)، طالب في تخصصي علوم الحاسوب والإعلام الرقمي، بهدف بناء أدوات بصرية تفاعلية تقرّب نظريات الاتصال والشبكات الاجتماعية للطلبة والأساتذة والباحثين.',
      githubCta: 'GitHub (Lassalihamza)',
      linkedinCta: 'LinkedIn',
      groundingHeading: '03 · الأساس العلمي ونطاق المحاكاة',
      groundingCitation:
        'Lerman, K., Yan, X., & Wu, X.-Z. (2016). The "Majority Illusion" in Social Networks. PLOS ONE, 11(2), e0147617.',
      groundingDisclaimer:
        'تُجرى جميع الحسابات لتوضيح الخصائص البنيوية للشبكات الاصطناعية في سياق تعليمي، ولا تمثل رصداً لمستخدمين حقيقيين ولا تنبؤاً بسلوك الرأي العام الواقعي.',
      startExpCta: 'ابدأ التجربة 01',
      backHomeCta: 'العودة للرئيسية',
    },
    terms: {
      eyebrow: 'LEGAL & ACADEMIC TERMS',
      title: 'شروط الاستخدام',
      subtitle:
        'ضوابط الاستخدام التعليمي والأكاديمي لمحاكاة THE DIGITAL SOCIETY',
      sections: [
        {
          number: '01',
          heading: 'النطاق التعليمي وعدم التنبؤ',
          body: 'تهدف التجارب والمختبرات التفاعلية على هذه المنصة إلى توضيح الخصائص البنيوية والرياضية للشبكات الاجتماعية (مثل وهم الأغلبية ومفارقة الصداقة) في إطار تعليمي بحت، ولا تُعد أداةً للتنبؤ بالرأي العام الواقعي أو تفسير السلوك النفسي للأفراد.',
        },
        {
          number: '02',
          heading: 'الاستخدام الأكاديمي والتدريسي',
          body: 'يُتاح استخدام المنصة ووضع المحاضرة (Instructor Mode) مجاناً للأساتذة الجامعيين والطلبة والباحثين في المحاضرات والعروض الصفية والتكليفات الدراسية، مع الإشارة إلى منصة THE DIGITAL SOCIETY والمراجع البحثية الأصلية المستشهد بها.',
        },
        {
          number: '03',
          heading: 'قابلية إعادة الإنتاج وتصدير البيانات',
          body: 'تمثل الروابط القابلة للمشاركة وملفات CSV المصدّرة مخرجات محاكاة اصطناعية حتمية (شبكات غير موجّهة بحجم N = 100)، ويجب وسمها بوضوح بوصفها بيانات محاكاة عند الاستشهاد بها في التقارير أو الأعمال الطلابية.',
        },
        {
          number: '04',
          heading: 'إخلاء المسؤولية',
          body: 'تُقدَّم هذه الأدوات والمحاكاة العلمية «كما هي» لأغراض الشرح التعليمي والتوضيح البصري، دون أي ضمانات صريحة أو ضمنية تتعلق بالاعتماد عليها خارج السياق التربوي والبحثي التعريفي.',
        },
      ],
      backHomeCta: 'العودة للرئيسية',
      goPrivacyCta: 'سياسة الخصوصية',
    },
    privacy: {
      eyebrow: 'PRIVACY & DATA ARCHITECTURE',
      title: 'سياسة الخصوصية',
      subtitle:
        'معمارية محلية بالكامل تحترم خصوصية المتعلم والباحث دون أي تعقّب',
      sections: [
        {
          number: '01',
          heading: 'معالجة محلية بالكامل داخل المتصفح',
          body: 'تعمل جميع خوارزميات توليد الشبكات، وإعادة ربط الدرجات، وتجارب Monte Carlo، وتصدير ملفات CSV داخل متصفح الزائر بالكامل (100% Client-Side Execution)، ولا تُرسَل أي مدخلات أو نتائج محاكاة إلى خوادم خارجية.',
        },
        {
          number: '02',
          heading: 'عدم جمع البيانات الشخصية أو التعقب',
          body: 'لا تتطلب المنصة إنشاء حسابات أو تسجيل دخول، ولا تجمع أي بيانات شخصية، ولا تستخدم ملفات تعريف ارتباط إعلانية أو تحليلات سلوكية من أطراف ثالثة.',
        },
        {
          number: '03',
          heading: 'التخزين المحلي المحدود',
          body: 'تستخدم المنصة مفتاحاً واحداً فقط في التخزين المحلي للمتصفح (localStorage تحت اسم tds_lang) لحفظ لغة الواجهة المختارة (العربية أو الإنجليزية) بين الزيارات.',
        },
        {
          number: '04',
          heading: 'روابط الحالة القابلة للمشاركة',
          body: 'عند الضغط على «نسخ رابط التجربة»، تُرمَّز معاملات التجربة الرياضية فقط (مثل البذرة seed، وبنية الشبكة net، والاستراتيجية strat، ونسبة الانتشار p، والترابط assort) ضمن سلسلة الاستعلام في الرابط، ولا يتضمن الرابط أي معرّفات شخصية.',
        },
      ],
      backHomeCta: 'العودة للرئيسية',
      goTermsCta: 'شروط الاستخدام',
    },
  },
  en: {
    header: {
      navAriaLabel: 'Primary platform navigation',
      studyNavAriaLabel: 'Study 01 sections',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      subtitleHomeInfo: 'Interactive Media Experiences',
      subtitleExperiment: 'Study 01 · Majority Illusion',
      navItems: {
        home: 'Home',
        studies: 'Studies',
        references: 'References',
        about: 'About',
      },
    },
    footer: {
      brand: 'THE DIGITAL SOCIETY',
      mission:
        'An interactive editorial platform transforming digital media theory and social network analysis into reproducible visual experiments for learning and university teaching.',
      badge: 'v1.0 · Client-Side Educational Lab',
      colExperimentsTitle: 'Study 01 Academic Pillars',
      colExperimentsLinks: {
        theory: '01 · Theoretical Framework',
        discover: '02.1 · Discover the Paradox',
        explore: '02.2 · Interactive Playground',
        investigate: '02.3 · Scientific Lab',
        applied: '03 · Applied Research Guide',
        instructor: 'Launch Instructor Mode',
        references: '04 · Academic References Database',
      },
      upcomingLabel: 'Research Roadmap: Study 02 · Spiral of Silence',
      colInfoTitle: 'Platform & Legal',
      colInfoLinks: {
        about: 'About Platform & Creator',
        methodology: 'Scientific Methodology',
        terms: 'Terms of Use',
        privacy: 'Privacy Policy',
      },
      creatorCredit: 'Created by Hamza Lassali',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyright:
        '© 2026 THE DIGITAL SOCIETY — Educational simulations only; no real-world user tracking.',
      bottomMeta: 'v1.0 · Lerman, Yan & Wu (2016)',
    },
    about: {
      eyebrow: 'ABOUT PLATFORM & CREATOR',
      title: 'About Platform & Creator',
      subtitle:
        'Bridging digital media theory, social network science, and interactive visual storytelling',
      missionHeading: '01 · Platform Mission',
      missionParagraphs: [
        'THE DIGITAL SOCIETY follows a structured three-stage pedagogical arc (DISCOVER → EXPLORE → INVESTIGATE) that guides learners from intuitive perceptual contrast to hands-on variable manipulation, and finally into formal mathematical analysis.',
        'Every module is crafted to work seamlessly both for self-directed exploration and live classroom projection (Data Show) without setup friction or technical barriers.',
      ],
      creatorHeading: '02 · About the Creator',
      creatorBody:
        'THE DIGITAL SOCIETY was designed and developed by Hamza Lassali, an undergraduate student in Computer Science and Digital Media, to transform communication and social network theories into interactive visual tools for students, lecturers, and researchers.',
      githubCta: 'GitHub (Lassalihamza)',
      linkedinCta: 'LinkedIn',
      groundingHeading: '03 · Academic Grounding & Scope',
      groundingCitation:
        'Lerman, K., Yan, X., & Wu, X.-Z. (2016). The "Majority Illusion" in Social Networks. PLOS ONE, 11(2), e0147617.',
      groundingDisclaimer:
        'All simulations illustrate structural graph properties on synthetic networks for educational understanding; they do not track real people or forecast real-world public opinion.',
      startExpCta: 'Start Experiment 01',
      backHomeCta: 'Back to Home',
    },
    terms: {
      eyebrow: 'LEGAL & ACADEMIC TERMS',
      title: 'Terms of Use',
      subtitle:
        'Guidelines for educational, classroom, and research use of THE DIGITAL SOCIETY',
      sections: [
        {
          number: '01',
          heading: 'Educational & Non-Predictive Scope',
          body: 'Simulations on THE DIGITAL SOCIETY illustrate structural network properties—such as the Majority Illusion and Friendship Paradox—strictly for educational clarity. They do not predict real-world public opinion, election outcomes, or individual psychological behavior.',
        },
        {
          number: '02',
          heading: 'Classroom & Academic Use',
          body: 'University lecturers, students, and researchers may freely use the platform and its Instructor Mode in lectures (Data Show), coursework, and academic presentations with attribution to THE DIGITAL SOCIETY and the cited peer-reviewed papers.',
        },
        {
          number: '03',
          heading: 'Reproducibility & Exported Data',
          body: 'Seeded shareable links and exported CSV datasets represent synthetic, deterministic simulation runs (undirected N = 100 graphs) and must be clearly labeled as synthetic simulation outputs when referenced.',
        },
        {
          number: '04',
          heading: 'Disclaimer',
          body: 'The platform and its interactive tools are provided "as is" for educational demonstration without warranties of any kind outside pedagogical and illustrative contexts.',
        },
      ],
      backHomeCta: 'Back to Home',
      goPrivacyCta: 'Privacy Policy',
    },
    privacy: {
      eyebrow: 'PRIVACY & DATA ARCHITECTURE',
      title: 'Privacy Policy',
      subtitle:
        '100% client-side execution with zero user tracking or personal data collection',
      sections: [
        {
          number: '01',
          heading: '100% Client-Side Execution',
          body: 'All graph generation, degree-preserving rewiring, Monte Carlo baselines, and CSV exports execute strictly inside your browser. Zero simulation inputs or results are transmitted to external servers.',
        },
        {
          number: '02',
          heading: 'No Tracking or Accounts',
          body: 'The platform requires no user registration or login, collects no personal identifiers, sets no advertising or behavioral analytics cookies, and embeds no third-party tracking scripts.',
        },
        {
          number: '03',
          heading: 'Minimal Local Storage',
          body: 'A single browser localStorage entry (tds_lang) is used solely to remember your chosen interface language (Arabic or English) across sessions.',
        },
        {
          number: '04',
          heading: 'Shareable URL Parameters',
          body: 'When you copy a reproducible experiment link, only mathematical simulation parameters (seed, net, strat, p, assort, xray) are encoded in the URL query string—never personal data.',
        },
      ],
      backHomeCta: 'Back to Home',
      goTermsCta: 'Terms of Use',
    },
  },
};
