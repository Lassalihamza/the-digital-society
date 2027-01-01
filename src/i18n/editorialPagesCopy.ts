import type { Language } from '../types/platform';

export interface GlobalChromeCopy {
  header: {
    navAriaLabel: string;
    studyNavAriaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    subtitleHomeInfo: string;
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
    instructorLabel: string;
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
      studyNavAriaLabel: 'أقسام الدراسة الحالية',
      menuOpenLabel: 'فتح قائمة التنقل',
      menuCloseLabel: 'إغلاق قائمة التنقل',
      subtitleHomeInfo: 'المجتمع الرقمي · Interactive Media Experiences',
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
      badge: 'Client-Side Educational Lab',
      colExperimentsTitle: 'الدراسات',
      instructorLabel: 'وضع المحاضرة (Instructor Mode)',
      colInfoTitle: 'عن المنصة والسياسات',
      colInfoLinks: {
        about: 'عن المنصة والمطوّر',
        methodology: 'المنهجية العلمية للدراسة 01',
        terms: 'شروط الاستخدام',
        privacy: 'سياسة الخصوصية',
      },
      creatorCredit: 'تطوير: حمزة (Hamza Lassali)',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyright:
        '© 2026 THE DIGITAL SOCIETY — محاكاة تعليمية مفتوحة لا تتعقب مستخدمين حقيقيين.',
      bottomMeta: 'Studies 01–04',
    },
    about: {
      eyebrow: 'ABOUT PLATFORM & CREATOR',
      title: 'عن المنصة والمطوّر',
      subtitle:
        'جسر بصري وتفاعلي بين نظريات الإعلام الرقمي وتحليل الشبكات الاجتماعية',
      missionHeading: '01 · رسالة المنصة ومنهجها التربوي',
      missionParagraphs: [
        'تدرس منصة THE DIGITAL SOCIETY أربع ظواهر مترابطة: وهم الأغلبية، ولولب الصمت، وأثر الحقيقة الوهمية، والانتقاء الخوارزمي. وتقوم كل دراسة على ثلاث ركائز: تأصيل نظري موثّق على مستوى الفقرة، ومختبر تفاعلي، ودليل تطبيقي يحوّل المفهوم إلى مؤشرات قابلة للقياس.',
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
        'هذه هي الورقة التي انطلقت منها الدراسة الأولى، وتضم قاعدة المصادر بقية المراجع. جميع المحاكاة تعليمية على بيانات اصطناعية، ومعاملات الدراسات 02–04 توضيحية، فلا تمثل رصداً لمستخدمين حقيقيين ولا تنبؤاً بالرأي العام.',
      startExpCta: 'تصفّح الدراسات',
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
          body: 'تهدف التجارب والمختبرات التفاعلية على هذه المنصة إلى توضيح آليات الظواهر المدروسة (مثل وهم الأغلبية ولولب الصمت وأثر التكرار وترتيب الخلاصات) في إطار تعليمي بحت، ولا تُعد أداةً للتنبؤ بالرأي العام الواقعي أو تفسير السلوك النفسي للأفراد.',
        },
        {
          number: '02',
          heading: 'الاستخدام الأكاديمي والتدريسي',
          body: 'يُتاح استخدام المنصة ووضع المحاضرة (Instructor Mode) مجاناً للأساتذة الجامعيين والطلبة والباحثين في المحاضرات والعروض الصفية والتكليفات الدراسية، مع الإشارة إلى منصة THE DIGITAL SOCIETY والمراجع البحثية الأصلية المستشهد بها.',
        },
        {
          number: '03',
          heading: 'قابلية إعادة الإنتاج وتصدير البيانات',
          body: 'تمثل الروابط القابلة للمشاركة وملفات CSV المصدّرة مخرجات محاكاة اصطناعية حتمية، ويجب وسمها بوضوح بوصفها بيانات محاكاة عند الاستشهاد بها في التقارير أو الأعمال الطلابية.',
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
          body: 'لا تتطلب المنصة إنشاء حسابات أو تسجيل دخول، ولا تجمع أي بيانات شخصية، ولا تستخدم ملفات تعريف ارتباط إعلانية أو تحليلات سلوكية من أطراف ثالثة. تُحمَّل الخطوط من خدمة Google Fonts، ولذلك يتصل متصفحك بخوادم Google عند فتح الصفحة.',
        },
        {
          number: '03',
          heading: 'التخزين المحلي المحدود',
          body: 'تستخدم المنصة ثلاثة مفاتيح في التخزين المحلي لمتصفحك: tds_lang لحفظ لغة الواجهة، وtds_prefs لحفظ الألوان والخط والشخصية التي اخترتها، وtds_notebook لحفظ توقعاتك ونتائجك في المختبرات، وما تكتبه في أوراق العمل، والرسوم التفاعلية التي أكملتها، وآخر صفحة دراسة فتحتها. لا يغادر أي منها جهازك. يمكنك إعادة ضبط التفضيلات من لوحة التخصيص، ومسح الدفتر من الصفحة الرئيسية، أو مسحها كلها من إعدادات المتصفح.',
        },
        {
          number: '04',
          heading: 'روابط الحالة القابلة للمشاركة',
          body: 'عند الضغط على «نسخ رابط التجربة»، تُرمَّز معاملات التجربة الرياضية فقط (مثل البذرة seed، وبنية الشبكة net، والاستراتيجية strat، ونسبة الانتشار p، والترابط assort، وإعدادات المختبرات sim) ضمن سلسلة الاستعلام في الرابط، ولا يتضمن الرابط أي معرّفات شخصية.',
        },
      ],
      backHomeCta: 'العودة للرئيسية',
      goTermsCta: 'شروط الاستخدام',
    },
  },
  en: {
    header: {
      navAriaLabel: 'Primary platform navigation',
      studyNavAriaLabel: 'Sections of this study',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      subtitleHomeInfo: 'Interactive Media Experiences',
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
      badge: 'Client-Side Educational Lab',
      colExperimentsTitle: 'Studies',
      instructorLabel: 'Launch Instructor Mode',
      colInfoTitle: 'Platform & Legal',
      colInfoLinks: {
        about: 'About Platform & Creator',
        methodology: 'Study 01 methodology',
        terms: 'Terms of Use',
        privacy: 'Privacy Policy',
      },
      creatorCredit: 'Created by Hamza Lassali',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyright:
        '© 2026 THE DIGITAL SOCIETY — Educational simulations only; no real-world user tracking.',
      bottomMeta: 'Studies 01–04',
    },
    about: {
      eyebrow: 'ABOUT PLATFORM & CREATOR',
      title: 'About Platform & Creator',
      subtitle:
        'Bridging digital media theory, social network science, and interactive visual storytelling',
      missionHeading: '01 · Platform Mission',
      missionParagraphs: [
        'THE DIGITAL SOCIETY studies four connected phenomena: the Majority Illusion, the Spiral of Silence, the Illusory Truth Effect and Algorithmic Curation. Each study rests on three pillars: a theoretical chapter cited paragraph by paragraph, an interactive lab, and an applied guide that turns the concept into measurable indicators.',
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
        'This is the paper Study 01 grew from; the references database lists the rest. All simulations are educational and run on synthetic data, and the parameters in Studies 02–04 are illustrative. They do not track real people or forecast public opinion.',
      startExpCta: 'Browse the studies',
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
          body: 'Simulations on THE DIGITAL SOCIETY illustrate how the phenomena work (network exposure, silence, repetition and feed ranking), strictly for teaching. They do not predict real-world public opinion, election outcomes, or individual psychological behavior.',
        },
        {
          number: '02',
          heading: 'Classroom & Academic Use',
          body: 'University lecturers, students, and researchers may freely use the platform and its Instructor Mode in lectures (Data Show), coursework, and academic presentations with attribution to THE DIGITAL SOCIETY and the cited peer-reviewed papers.',
        },
        {
          number: '03',
          heading: 'Reproducibility & Exported Data',
          body: 'Seeded shareable links and exported CSV datasets represent synthetic, deterministic simulation runs and must be clearly labeled as synthetic simulation outputs when referenced.',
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
          body: 'The platform requires no user registration or login, collects no personal identifiers, sets no advertising or behavioral analytics cookies, and embeds no third-party tracking scripts. Fonts are loaded from Google Fonts, so your browser contacts Google’s servers when a page opens.',
        },
        {
          number: '03',
          heading: 'Minimal Local Storage',
          body: 'Three browser localStorage entries are used: tds_lang remembers your interface language; tds_prefs keeps the colours, type and figure you chose; and tds_notebook keeps your lab predictions, results, worksheet drafts, the interactive figures you finished and the last study page you opened. None of them leaves your device. Reset your preferences from the personalise panel, clear the notebook from the home page, or remove everything in your browser settings.',
        },
        {
          number: '04',
          heading: 'Shareable URL Parameters',
          body: 'When you copy a reproducible experiment link, only mathematical simulation parameters (seed, net, strat, p, assort, xray, sim) are encoded in the URL query string—never personal data.',
        },
      ],
      backHomeCta: 'Back to Home',
      goTermsCta: 'Terms of Use',
    },
  },
};
