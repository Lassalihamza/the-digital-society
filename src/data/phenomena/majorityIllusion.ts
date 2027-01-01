import type { Language } from '../../types/platform';
import type { PlatformRoute } from '../../types/platform';

export type InlineTextSegment =
  | { type: 'text'; text: string }
  | { type: 'bdi'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'ref'; refId: string };

export type TheorySectionId = string;

export interface TheorySubsection {
  title: string;
  paragraphs: readonly (readonly InlineTextSegment[])[];
}

export interface TheoryCallout {
  title: string;
  body: readonly InlineTextSegment[];
}

export interface ConceptLabMapping {
  id: string;
  communicationTerm: string;
  communicationSubterm?: string;
  communicationExplanation: string;
  labRepresentation: string;
  labTechnicalTerm?: string;
}

export interface TheorySectionContent {
  id: TheorySectionId;
  number: string;
  shortLabel: string;
  title: string;
  paragraphs: readonly (readonly InlineTextSegment[])[];
  pullQuote?: readonly InlineTextSegment[];
  subsections?: readonly TheorySubsection[];
  callout?: TheoryCallout;
}

export interface PhenomenonTheoryContent {
  masthead: {
    eyebrow: string;
    title: string;
    titleBdi?: string;
    subtitle: string;
    readingTime: string;
    sourcesCountLabel: string;
    jumpToLabLabel: string;
  };
  sidebar: {
    outlineTitle: string;
    pathTitle: string;
    pathSteps: readonly {
      number: string;
      label: string;
      route: PlatformRoute;
      isCurrent?: boolean;
    }[];
  };
  sections: readonly TheorySectionContent[];
  bridgeTable: {
    colCommunication: string;
    colLab: string;
    rows: readonly ConceptLabMapping[];
  };
  endnotes: {
    heading: string;
    openInDbLabel: string;
    referenceIds: readonly string[];
  };
  nextStep: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

export const MAJORITY_ILLUSION_THEORY: Record<Language, PhenomenonTheoryContent> = {
  ar: {
    masthead: {
      eyebrow: 'الدراسة 01 · التأصيل النظري',
      title: 'وهم الأغلبية',
      titleBdi: 'Majority Illusion',
      subtitle:
        'التأصيل النظري بلغة علوم الإعلام والاتصال — لماذا يبدو صوت الأقلية أحياناً كإجماع عام؟',
      readingTime: '٥ دقائق قراءة',
      sourcesCountLabel: '٦ مصادر أكاديمية',
      jumpToLabLabel: 'انتقل مباشرة إلى المختبر التفاعلي',
    },
    sidebar: {
      outlineTitle: 'محاور التأصيل النظري',
      pathTitle: 'مسار الدراسة الأكاديمية',
      pathSteps: [
        {
          number: '01',
          label: 'التأصيل النظري',
          route: 'exp01-theory',
          isCurrent: true,
        },
        {
          number: '02',
          label: 'المختبر التفاعلي',
          route: 'exp01-discover',
        },
        {
          number: '03',
          label: 'الدليل التطبيقي',
          route: 'exp01-applied',
        },
      ],
    },
    sections: [
      {
        id: 'concept',
        number: '01',
        shortLabel: 'المفهوم الاتصالي',
        title: 'المفهوم الاتصالي لوهم الأغلبية',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'في بيئات الاتصال الرقمي المعاصرة، لا تتشكّل قناعة الجمهور بما هو «شائع» أو «سائد» عبر إحصاءٍ شاملٍ لآراء المجتمع كله، بل عبر ما يراه كل فردٍ في خلاصته اليومية ودائرة متابعاته. يشير مفهوم ',
            },
            { type: 'strong', text: 'وهم الأغلبية' },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Majority Illusion)' },
            {
              type: 'text',
              text: ' إلى فجوةٍ إدراكيةٍ حادّة بين ',
            },
            { type: 'strong', text: 'مناخ الرأي العام الفعلي' },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Actual Opinion Climate)' },
            { type: 'text', text: ' و' },
            { type: 'strong', text: 'مناخ الرأي العام المُدرَك' },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Perceived Opinion Climate)' },
            {
              type: 'text',
              text: '؛ إذ قد يبدو موقفٌ تتبنّاه أقليةٌ محدودة في المجتمع الرقمي وكأنه رأي الأغلبية الساحقة لدى معظم المتلقّين ',
            },
            { type: 'ref', refId: 'lerman-2016' },
            { type: 'text', text: '.' },
          ],
          [
            {
              type: 'text',
              text: 'الأهم من ذلك في التحليل الإعلامي أن هذه الظاهرة لا تنشأ عن قصورٍ في وعي الجمهور أو سذاجة الفرد، بل عن ',
            },
            {
              type: 'strong',
              text: 'تشوّهٍ بنيوي في الظهور الاتصالي',
            },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Structural Distortion in Communicative Visibility)' },
            {
              type: 'text',
              text: '. فعندما تتوزّع الأصوات على نحوٍ غير متكافئ داخل شبكة التفاعلات، يصبح ما يلتقطه المتلقّي الصادق من بيئته المباشرة عيّنةً منحازةً توحي له بوجود إجماعٍ غير حقيقي.',
            },
          ],
        ],
        pullQuote: [
          {
            type: 'text',
            text: 'لا يكمن وهم الأغلبية في خللٍ بإدراك الفرد، بل في الطريقة التي تنظّم بها الشبكة الاجتماعية من يظهر في مجال رؤيته اليومي.',
          },
        ],
      },
      {
        id: 'roots',
        number: '02',
        shortLabel: 'الجذور النظرية',
        title: 'الجذور في نظريات الإعلام والاتصال',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'على الرغم من أن الصياغة الرياضية الحديثة لوهم الأغلبية برزت في علم الشبكات الحاسوبية، فإن جوهرها يتقاطع مباشرةً مع ركيزتين كلاسيكيتين في بحوث الاتصال الجماهيري والرأي العام.',
            },
          ],
        ],
        subsections: [
          {
            title: 'أولاً: نظرية تدفق الاتصال على مرحلتين وقادة الرأي',
            paragraphs: [
              [
                {
                  type: 'text',
                  text: 'بيّن إليهو كاتز وبول لازارسفيلد في دراستهما التأسيسية حول ',
                },
                { type: 'strong', text: 'تدفق الاتصال على مرحلتين' },
                { type: 'text', text: ' ' },
                { type: 'bdi', text: '(Two-Step Flow of Communication)' },
                {
                  type: 'text',
                  text: ' أن الرسائل الإعلامية لا تصل إلى الجمهور بوصفهم أفراداً معزولين متساوي التأثير، بل تمرّ عبر ',
                },
                { type: 'strong', text: 'قادة الرأي' },
                { type: 'text', text: ' ' },
                { type: 'bdi', text: '(Opinion Leaders)' },
                {
                  type: 'text',
                  text: ' الذين يعيدون تأطير القضايا وتفسيرها في محيطهم الشخصي ',
                },
                { type: 'ref', refId: 'katz-lazarsfeld-1955' },
                { type: 'text', text: '.' },
              ],
              [
                {
                  type: 'text',
                  text: 'في المنصات الرقمية المعاصرة، يتضاعف أثر هذه الوساطة بسبب بنية الانتباه غير المتكافئة: إذ تتركّز المتابعات في قلةٍ من الحسابات المحورية فائقة الظهور مقابل أغلبيةٍ محدودة الانتشار ',
                },
                { type: 'ref', refId: 'barabasi-albert-1999' },
                {
                  type: 'text',
                  text: '. وحين يتبنّى قادة الرأي أو الحسابات المركزية موقفاً بعينه، يتضخّم حضوره في قنوات التلقّي اليومية بما يفوق وزنه العددي الحقيقي.',
                },
              ],
            ],
          },
          {
            title: 'ثانياً: نظرية لولب الصمت وإدراك مناخ الرأي',
            paragraphs: [
              [
                {
                  type: 'text',
                  text: 'قدّمت إليزابيث نويل-نيومان نظرية ',
                },
                { type: 'strong', text: 'لولب الصمت' },
                { type: 'text', text: ' ' },
                { type: 'bdi', text: '(Spiral of Silence)' },
                {
                  type: 'text',
                  text: ' لتفسير كيف يراقب الفرد «حاسة الرأي» في محيطه باستمرار تقديراً لما يعتقده الآخرون؛ فإذا شعر أن رأيه ينتمي إلى الأغلبية الصاعدة عبّر عنه بثقة، وإذا ظنّ نفسه في أقليةٍ معزولة آثر الصمت خوفاً من العزلة الاجتماعية ',
                },
                { type: 'ref', refId: 'noelle-neumann-1974' },
                { type: 'text', text: '.' },
              ],
              [
                {
                  type: 'text',
                  text: 'هنا يظهر التقاطع الحاسم: يعمل وهم الأغلبية بوصفه ',
                },
                { type: 'strong', text: 'المُشغِّل الإدراكي' },
                { type: 'text', text: ' ' },
                { type: 'bdi', text: '(Perceptual Trigger)' },
                {
                  type: 'text',
                  text: ' الذي يدفع أغلبيةً صامتةً إلى الاعتقاد الخاطئ بأنها أقلية، فتتراجع عن التعبير في الفضاء العام وتترك المشهد الظاهر فعلياً لصوت الأقلية.',
                },
              ],
            ],
          },
        ],
      },
      {
        id: 'mechanism',
        number: '03',
        shortLabel: 'البيئة المحلية والإدراك',
        title: 'البيئة الاتصالية المحلية ومفارقة الإدراك',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'لماذا يخطئ الجمهور تقدير حجم التأييد في الفضاء الرقمي؟ الإجابة في بساطتها عميقة: لا يملك أي مستخدمٍ نافذةً موضوعيةً تطل على المجتمع الرقمي بأسره. كل فردٍ لا يراقب إلا ',
            },
            { type: 'strong', text: 'بيئته الاتصالية المباشرة' },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Immediate Communicative Circle)' },
            {
              type: 'text',
              text: ' المكوّنة من الأصدقاء والمتابَعين والمصادر التي يطّلع على منشوراتها.',
            },
          ],
          [
            {
              type: 'text',
              text: 'هنا تتجلّى الآلية التي صاغها عالم الاجتماع سكوت فيلد تحت اسم ',
            },
            { type: 'strong', text: 'مفارقة الصداقة' },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Friendship Paradox)' },
            {
              type: 'text',
              text: ': لأن الشخصيات العامة والحسابات عالية التفاعل ترتبط بأعدادٍ كبيرة جداً من الناس، فإنها حاضرةٌ في دوائر التلقّي لدى عددٍ غير متناسب من المستخدمين مقارنةً بالفرد العادي ',
            },
            { type: 'ref', refId: 'feld-1991' },
            {
              type: 'text',
              text: '. وبناءً على ذلك، يميل متوسط ما يراه المتلقّي في محيطه إلى عكس آراء الأكثر بروزاً لا آراء الأكثر عدداً ',
            },
            { type: 'ref', refId: 'lerman-2016' },
            { type: 'text', text: '.' },
          ],
        ],
      },
      {
        id: 'manifestations',
        number: '04',
        shortLabel: 'التجلّيات الرقمية',
        title: 'التجلّيات المعاصرة في الفضاء الرقمي',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'تُفسّر هذه الآلية كيف تتحوّل أقليةٌ مترابطة أو مدعومة بحساباتٍ مركزية إلى ظاهرةٍ طاغية في الإدراك العام عبر منصات التواصل. في دراسات الرأي العام الرقمي، تبرز هذه الظاهرة في حالات ',
            },
            { type: 'strong', text: 'التضخيم المنسّق والحملات المصطنعة' },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Coordinated Amplification & Astroturfing)' },
            {
              type: 'text',
              text: '؛ حيث يجري استهداف العقد ذات الظهور العالي أو تنسيق شبكات نشرٍ متزامنة لصناعة انطباعٍ بتيّارٍ شعبي عارم ',
            },
            { type: 'ref', refId: 'keller-2020' },
            { type: 'text', text: '.' },
          ],
          [
            {
              type: 'text',
              text: 'ونلاحظ التجلّي نفسه في ',
            },
            { type: 'strong', text: 'صناعة الترند' },
            { type: 'text', text: ' ' },
            { type: 'bdi', text: '(Manufactured Trending Hashtags)' },
            {
              type: 'text',
              text: ' والنقاشات الاستهلاكية أو الاجتماعية الحادّة: فحين تتكرّر الفكرة في الخط الزمني لدى معظم المتابعين بسبب تمركزها لدى حساباتٍ محورية، يتشكّل انطباعٌ تلقائي بأن «الجميع يتحدث عن هذا الآن» رغم محدودية قاعدتها الفعلية.',
            },
          ],
        ],
        callout: {
          title: 'تمييز منهجي: تشوّه التعرّض البنيوي مقابل الإقناع النفسي',
          body: [
            {
              type: 'text',
              text: 'يركّز نموذج وهم الأغلبية على ',
            },
            { type: 'strong', text: 'هندسة التعرّض والظهور' },
            {
              type: 'text',
              text: ' (من يرى ماذا؟)، وليس على جودة الحجّة الإقناعية أو التحوّل الأيديولوجي طويل الأمد. فالجمهور قد ينخدع بحجم التيّار المُمثَّل أمامه حتى قبل أن يتبنّاه أو يناقشه.',
            },
          ],
        },
      },
      {
        id: 'bridge',
        number: '05',
        shortLabel: 'جسر إلى المختبر',
        title: 'جسر المفاهيم: من لغة الإعلام والاتصال إلى المختبر التفاعلي',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'في الركيزة الثانية (المختبر التفاعلي)، تتحوّل هذه المفاهيم الاتصالية إلى شبكةٍ بصرية تفاعلية مكوّنة من ',
            },
            { type: 'bdi', text: '100' },
            {
              type: 'text',
              text: ' فرد تتيح لك اختبار أثر البنية بنفسك. يلخّص الجدول التالي كيف يترجم المختبر كل مفهومٍ إعلامي إلى تمثيلٍ بصري ومؤشّرٍ قابلٍ للقياس:',
            },
          ],
        ],
      },
    ],
    bridgeTable: {
      colCommunication: 'المفهوم في علوم الإعلام والاتصال',
      colLab: 'التمثيل في المختبر التفاعلي',
      rows: [
        {
          id: 'opinion-leaders',
          communicationTerm: 'قادة الرأي والحسابات المركزية',
          communicationSubterm: 'Opinion Leaders & Central Accounts',
          communicationExplanation:
            'الفاعلون الأكثر ارتباطاً وتأثيراً في توجيه الانتباه داخل الفضاء العام.',
          labRepresentation: 'العقد المحورية الكبرى باللون الطيني',
          labTechnicalTerm: 'Hubs',
        },
        {
          id: 'actual-climate',
          communicationTerm: 'مناخ الرأي العام الفعلي',
          communicationSubterm: 'Actual Opinion Climate',
          communicationExplanation:
            'النسبة الحقيقية لمن يتبنّون الرأي داخل المجتمع الكلّي بعيداً عن ضجيج الظهور.',
          labRepresentation: 'نسبة الانتشار الحقيقي في المجتمع',
          labTechnicalTerm: 'Actual Prevalence, p',
        },
        {
          id: 'immediate-circle',
          communicationTerm: 'البيئة الاتصالية المباشرة للفرد',
          communicationSubterm: 'Immediate Communicative Circle',
          communicationExplanation:
            'المحيط الشخصي المحدود الذي يستقي منه الفرد انطباعه عن السائد.',
          labRepresentation: 'شبكة المتابعات المباشرة والتعرّض المحلي',
          labTechnicalTerm: 'Local Exposure',
        },
        {
          id: 'perceived-consensus',
          communicationTerm: 'انخداع الجمهور بإجماع ظاهري',
          communicationSubterm: 'Perceived Consensus Illusion',
          communicationExplanation:
            'نسبة الأفراد الذين يبدو لهم الرأي النادر وكأنه رأي الأغلبية في دوائرهم.',
          labRepresentation: 'معدل وهم الأغلبية',
          labTechnicalTerm: 'Majority Illusion Rate',
        },
        {
          id: 'prominence-skew',
          communicationTerm: 'انحياز الظهور لدى المؤثرين',
          communicationSubterm: 'Prominence Visibility Skew',
          communicationExplanation:
            'طغيان حضور الأكثر شهرةً داخل خلاصات المتابعين مقارنةً بحجمهم العددي.',
          labRepresentation: 'انحياز التعرّض المحلي ومفارقة الصداقة',
          labTechnicalTerm: 'LEB & Friendship Paradox',
        },
      ],
    },
    endnotes: {
      heading: 'قائمة الهوامش والمصادر الموظّفة في هذا التأصيل',
      openInDbLabel: 'عرض في قاعدة المصادر',
      referenceIds: [
        'lerman-2016',
        'katz-lazarsfeld-1955',
        'noelle-neumann-1974',
        'feld-1991',
        'barabasi-albert-1999',
        'keller-2020',
      ],
    },
    nextStep: {
      eyebrow: 'NEXT PILLAR · HANDS-ON SIMULATION',
      title: 'اختبر هذه النظرية بصرياً وتفاعلياً',
      description:
        'الآن وقد اتضحت الجذور الاتصالية لوهم الأغلبية، انتقل إلى المختبر التفاعلي لتشهد المفارقة بعينيك عبر ثلاث مراحل: اكتشف، جرّب، ثم حلّل.',
      primaryCta: 'انتقل إلى 02 · المختبر التفاعلي',
      secondaryCta: 'تصفّح 03 · الدليل التطبيقي',
    },
  },
  en: {
    masthead: {
      eyebrow: 'PHENOMENON 01 · THEORETICAL FRAMEWORK',
      title: 'Majority Illusion',
      subtitle:
        'Theoretical foundations in Media & Communication Studies — why a minority voice can appear as public consensus.',
      readingTime: '5 min read',
      sourcesCountLabel: '6 Academic Sources',
      jumpToLabLabel: 'Jump straight to Interactive Lab',
    },
    sidebar: {
      outlineTitle: 'Framework Sections',
      pathTitle: 'Academic Study Path',
      pathSteps: [
        {
          number: '01',
          label: 'Theoretical Framework',
          route: 'exp01-theory',
          isCurrent: true,
        },
        {
          number: '02',
          label: 'Interactive Lab',
          route: 'exp01-discover',
        },
        {
          number: '03',
          label: 'Applied Guide',
          route: 'exp01-applied',
        },
      ],
    },
    sections: [
      {
        id: 'concept',
        number: '01',
        shortLabel: 'Communicative Concept',
        title: 'The Communicative Concept of Majority Illusion',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'In digital communication environments, audiences rarely form impressions of what is "popular" or "prevailing" by conducting a census of the entire society. Instead, people infer consensus from what appears repeatedly in their daily feeds and personal circles. The ',
            },
            { type: 'strong', text: 'Majority Illusion' },
            {
              type: 'text',
              text: ' names a sharp perceptual gap between the ',
            },
            { type: 'strong', text: 'actual climate of public opinion' },
            { type: 'text', text: ' and the ' },
            { type: 'strong', text: 'perceived climate of public opinion' },
            {
              type: 'text',
              text: '—a condition in which a small minority viewpoint appears to most observers as the local majority consensus ',
            },
            { type: 'ref', refId: 'lerman-2016' },
            { type: 'text', text: '.' },
          ],
          [
            {
              type: 'text',
              text: 'Crucially for media scholarship, this illusion does not stem from gullibility or faulty reasoning on the part of the audience. Rather, it is a ',
            },
            {
              type: 'strong',
              text: 'structural distortion in communicative visibility',
            },
            {
              type: 'text',
              text: ': when attention and connections are distributed unevenly, ordinary users drawing accurate conclusions from their immediate environment still arrive at a distorted picture of society.',
            },
          ],
        ],
        pullQuote: [
          {
            type: 'text',
            text: 'The Majority Illusion is not a flaw in individual judgment; it is a property of how the social network arranges who is visible in everyday life.',
          },
        ],
      },
      {
        id: 'roots',
        number: '02',
        shortLabel: 'Communication Roots',
        title: 'Roots in Media & Communication Theories',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'While its formal mathematical proof emerged in computational network science, the communicative logic of the Majority Illusion builds directly on two foundational pillars of media and public opinion theory.',
            },
          ],
        ],
        subsections: [
          {
            title: '1. Two-Step Flow of Communication & Opinion Leaders',
            paragraphs: [
              [
                {
                  type: 'text',
                  text: 'Elihu Katz and Paul Lazarsfeld established through the ',
                },
                { type: 'strong', text: 'Two-Step Flow of Communication' },
                {
                  type: 'text',
                  text: ' that media messages do not reach atomized individuals equally; instead, they flow through central ',
                },
                { type: 'strong', text: 'opinion leaders' },
                {
                  type: 'text',
                  text: ' who filter, amplify, and frame issues within interpersonal circles ',
                },
                { type: 'ref', refId: 'katz-lazarsfeld-1955' },
                { type: 'text', text: '.' },
              ],
              [
                {
                  type: 'text',
                  text: 'Modern digital platforms intensify this asymmetry through skewed, scale-free attention distributions, in which a handful of highly visible accounts hold vastly more connections than ordinary users ',
                },
                { type: 'ref', refId: 'barabasi-albert-1999' },
                {
                  type: 'text',
                  text: '. When opinion leaders or central accounts champion a stance, its visibility across everyday feeds scales far beyond its true headcount.',
                },
              ],
            ],
          },
          {
            title: '2. The Spiral of Silence & Perceived Opinion Climate',
            paragraphs: [
              [
                {
                  type: 'text',
                  text: 'Elisabeth Noelle-Neumann’s ',
                },
                { type: 'strong', text: 'Spiral of Silence' },
                {
                  type: 'text',
                  text: ' theory argues that people continuously scan their social environment with a "quasi-statistical organ" to gauge the prevailing opinion climate. Those who perceive their view as gaining ground speak openly, whereas those who feel isolated fall silent out of fear of social isolation ',
                },
                { type: 'ref', refId: 'noelle-neumann-1974' },
                { type: 'text', text: '.' },
              ],
              [
                {
                  type: 'text',
                  text: 'Here lies the decisive link between the two traditions: Majority Illusion serves as the ',
                },
                { type: 'strong', text: 'perceptual trigger' },
                {
                  type: 'text',
                  text: ' that can convince a quiet majority that it is actually a minority—inducing self-censorship and leaving the public stage to a vocal few.',
                },
              ],
            ],
          },
        ],
      },
      {
        id: 'mechanism',
        number: '03',
        shortLabel: 'Local Environment',
        title: 'Local Communicative Environment & Perceptual Distortion',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'Why do audiences misread consensus so systematically? Because no individual observes the entire digital public sphere directly. Each person samples only a narrow ',
            },
            { type: 'strong', text: 'immediate communicative circle' },
            {
              type: 'text',
              text: ' composed of the friends, creators, and accounts they follow.',
            },
          ],
          [
            {
              type: 'text',
              text: 'This is where sociologist Scott Feld’s ',
            },
            { type: 'strong', text: 'Friendship Paradox' },
            {
              type: 'text',
              text: ' shapes media perception: because prominent accounts and opinion leaders appear in the feeds of vastly more people than ordinary individuals do, their voices systematically over-represent themselves inside the average user’s local feed ',
            },
            { type: 'ref', refId: 'feld-1991' },
            {
              type: 'text',
              text: '. Consequently, widespread local illusion can emerge even when global support remains minimal ',
            },
            { type: 'ref', refId: 'lerman-2016' },
            { type: 'text', text: '.' },
          ],
        ],
      },
      {
        id: 'manifestations',
        number: '04',
        shortLabel: 'Digital Manifestations',
        title: 'Contemporary Digital Media Manifestations',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'In digital public opinion research, this structural mechanism illuminates how coordinated actors manufacture the appearance of widespread consensus. Empirical studies of ',
            },
            {
              type: 'strong',
              text: 'Coordinated Amplification & Astroturfing',
            },
            {
              type: 'text',
              text: ' show how strategic positioning around high-visibility hubs creates the impression of grassroots momentum where organic participation is scarce ',
            },
            { type: 'ref', refId: 'keller-2020' },
            { type: 'text', text: '.' },
          ],
          [
            {
              type: 'text',
              text: 'The same visibility skew underlies ',
            },
            { type: 'strong', text: 'manufactured trending hashtags' },
            {
              type: 'text',
              text: ' and polarized consumer or civic debates: when a viewpoint circulates through central hubs simultaneously, most observers conclude that "everyone is talking about it" regardless of its actual population share.',
            },
          ],
        ],
        callout: {
          title:
            'Analytical Distinction: Structural Exposure Distortion vs. Psychological Persuasion',
          body: [
            {
              type: 'text',
              text: 'The Majority Illusion model isolates ',
            },
            { type: 'strong', text: 'exposure architecture' },
            {
              type: 'text',
              text: ' (who sees whose stance), not persuasive rhetoric or deep attitude change. An audience can misperceive a minority as a majority before a single persuasive argument even takes hold.',
            },
          ],
        },
      },
      {
        id: 'bridge',
        number: '05',
        shortLabel: 'Concept-to-Lab Bridge',
        title: 'Concept-to-Lab Translation Bridge',
        paragraphs: [
          [
            {
              type: 'text',
              text: 'In Pillar 2 (the Interactive Lab), these communication concepts become a live 100-person network where you can manipulate visibility yourself. The table below maps each communication concept to its exact visual and quantitative representation in the lab:',
            },
          ],
        ],
      },
    ],
    bridgeTable: {
      colCommunication: 'Media & Communication Concept',
      colLab: 'Interactive Lab Representation',
      rows: [
        {
          id: 'opinion-leaders',
          communicationTerm: 'Opinion Leaders & Central Accounts',
          communicationExplanation:
            'High-visibility actors who disproportionately mediate attention across feeds.',
          labRepresentation: 'Terracotta high-degree central nodes',
          labTechnicalTerm: 'Hubs',
        },
        {
          id: 'actual-climate',
          communicationTerm: 'Actual Opinion Climate',
          communicationExplanation:
            'The true share of society holding the viewpoint, independent of feed prominence.',
          labRepresentation: 'Global share of active nodes in the network',
          labTechnicalTerm: 'Actual Prevalence, p',
        },
        {
          id: 'immediate-circle',
          communicationTerm: 'Immediate Communicative Circle',
          communicationExplanation:
            'The narrow personal neighborhood from which an observer infers public consensus.',
          labRepresentation: 'Direct follow connections & neighbor share',
          labTechnicalTerm: 'Local Exposure',
        },
        {
          id: 'perceived-consensus',
          communicationTerm: 'Perceived Consensus Illusion',
          communicationExplanation:
            'Share of observers whose immediate circle makes the minority appear as a majority.',
          labRepresentation: 'Percentage of nodes under local majority illusion',
          labTechnicalTerm: 'Majority Illusion Rate',
        },
        {
          id: 'prominence-skew',
          communicationTerm: 'Prominence Visibility Skew',
          communicationExplanation:
            'Over-representation of highly connected voices inside ordinary observers’ feeds.',
          labRepresentation: 'Neighbor degree skew & local bias indicator',
          labTechnicalTerm: 'LEB & Friendship Paradox',
        },
      ],
    },
    endnotes: {
      heading: 'Endnotes in This Framework',
      openInDbLabel: 'Open in References',
      referenceIds: [
        'lerman-2016',
        'katz-lazarsfeld-1955',
        'noelle-neumann-1974',
        'feld-1991',
        'barabasi-albert-1999',
        'keller-2020',
      ],
    },
    nextStep: {
      eyebrow: 'NEXT PILLAR · HANDS-ON SIMULATION',
      title: 'Test This Theory Visually & Interactively',
      description:
        'Now that the communication foundations are clear, step into the Interactive Lab to experience the perceptual paradox firsthand across three stages: Discover, Explore, and Investigate.',
      primaryCta: 'Proceed to 02 · Interactive Lab',
      secondaryCta: 'Explore 03 · Applied Guide',
    },
  },
};
