import type { Language } from '../../types/platform';
import type { PhenomenonAppliedGuide } from '../../types/phenomenon';

export type InlineTextSegment =
  | { type: 'text'; text: string }
  | { type: 'bdi'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'ref'; refId: string };

export type TheorySectionId =
  | 'concept'
  | 'roots'
  | 'mechanism'
  | 'manifestations'
  | 'bridge';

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
      route: 'exp01-theory' | 'exp01-discover' | 'exp01-applied';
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
      eyebrow: 'PHENOMENON 01 · THEORETICAL FRAMEWORK',
      title: 'وهم الأغلبية',
      titleBdi: 'Majority Illusion',
      subtitle:
        'التأصيل النظري بلغة علوم الإعلام والاتصال — لماذا يبدو صوت الأقلية أحياناً كإجماع عام؟',
      readingTime: '٥ دقائق قراءة',
      sourcesCountLabel: '٦ مراجع محكّمة',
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
      sourcesCountLabel: '6 Peer-Reviewed Sources',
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

export const MAJORITY_ILLUSION_APPLIED_GUIDE: PhenomenonAppliedGuide = {
  subtitle: {
    ar: 'دليل منهجي تطبيقي لطلبة الإعلام والاتصال (ليسانس، ماستر، دكتوراه) لتحويل مفهوم وهم الأغلبية من قراءة نظرية إلى تحليل ميداني قابل للقياس.',
    en: 'An operational research guide for Media & Communication students (BA, MA, PhD) translating the Majority Illusion from theoretical prose into measurable empirical analysis.',
  },
  problemFraming: {
    ar: 'أكثر الأخطاء شيوعاً في الفصول التطبيقية هو الاكتفاء بإعادة كتابة التعريف النظري بصيغة الماضي («أثبتت دراستنا أن وهم الأغلبية يضلل الجمهور...») دون قياسٍ فعلي للبنية أو العينة. صُمّم هذا الدليل لينقلك خطوةً بخطوة من التوصيف النظري العام إلى التحويل الإجرائي وتصميم دراسة حالة رقمية متكاملة.',
    en: 'The most frequent pitfall in applied thesis chapters is repeating theoretical definitions in the past tense ("our study proved that Majority Illusion misleads audiences...") without empirical operationalization. This guide bridges the gap from general conceptual prose to measurable indicators and a worked case study.',
  },
  contrasts: [
    {
      id: 'sample-framing',
      stage: {
        ar: '01 · توصيف الظاهرة في العينة',
        en: '01 · Framing the Phenomenon in the Sample',
      },
      flawedTheoreticalDraft: {
        ar: '«أثبتت دراستنا أن وهم الأغلبية ظاهرة خطيرة تجعل الأقلية تبدو كأغلبية في مواقع التواصل الاجتماعي.»',
        en: '"Our study proved that the Majority Illusion is a dangerous phenomenon that makes a minority appear as a majority on social media."',
      },
      flawedReason: {
        ar: 'مجرد تكرار للتعريف النظري بصيغة الماضي دون أي مؤشر أو دليل مستخرج من عينة الدراسة.',
        en: 'Merely restates the theoretical definition in the past tense with zero empirical evidence from the sample.',
      },
      soundAppliedDraft: {
        ar: '«أظهر تحليل 240 منشوراً ضمن الوسم أن 11% فقط من الحسابات الناشرة (14 حساباً مركزياً يتجاوز متابعو كل منها 50 ألفاً) استحوذت على 71% من إجمالي إعادة النشر والتعرض المرئي في العينة.»',
        en: '"Content analysis of 240 posts under the hashtag revealed that just 11% of publishing accounts (14 central accounts exceeding 50,000 followers each) accounted for 71% of total reposts and visible feed exposure in the sample."',
      },
      appliedReason: {
        ar: 'يحدّد حجم العينة، ونسبة الفاعلين المركزيين، وحجم التفاوت الفعلي في الظهور بالأرقام.',
        en: 'Specifies exact sample size, central actor share, and quantified visibility skew.',
      },
    },
    {
      id: 'opinion-leaders',
      stage: {
        ar: '02 · تحليل دور قادة الرأي',
        en: '02 · Analyzing Opinion Leaders',
      },
      flawedTheoreticalDraft: {
        ar: '«يلعب المؤثرون وقادة الرأي دوراً كبيراً في توجيه الجمهور كما أوضح كاتز ولازارسفيلد في نظرية التدفق على مرحلتين.»',
        en: '"Influencers and opinion leaders play a major role in guiding the public, as Katz and Lazarsfeld explained in the Two-Step Flow theory."',
      },
      flawedReason: {
        ar: 'استشهاد نظري عام لم يُختبر إجرائياً على حسابات العينة أو توقيت النشر.',
        en: 'A generic literature citation that was never operationalized or tested against the dataset.',
      },
      soundAppliedDraft: {
        ar: '«بتصنيف الحسابات إلى فئتين (حسابات مركزية > 20k متابع مقابل حسابات عادية < 1k)، تبيّن أن 9 من أصل 10 منشورات تصدّرت واجهة الوسم صدرت عن الفئة الأولى خلال الساعات الست الأولى.»',
        en: '"Classifying accounts into two tiers (central accounts > 20k followers vs. ordinary accounts < 1k) showed that 9 out of the 10 top-ranked posts in the hashtag feed originated from central accounts within the first six hours."',
      },
      appliedReason: {
        ar: 'يعرّف «قادة الرأي» بعتبة قابلة للقياس ويقارن حضورهم زمنياً داخل واجهة التلقّي.',
        en: 'Defines opinion leaders with a measurable threshold and tracks their visibility share over time.',
      },
    },
    {
      id: 'perceived-climate',
      stage: {
        ar: '03 · قراءة مناخ الرأي العام والتعليقات',
        en: '03 · Measuring Perceived Opinion Climate',
      },
      flawedTheoreticalDraft: {
        ar: '«شعر المستخدمون أن الجميع يؤيد القرار بسبب وجود إجماع كبير على المنصة.»',
        en: '"Users felt that everyone supported the decision because there was strong consensus across the platform."',
      },
      flawedReason: {
        ar: 'تعميم نفسي غير مقاس يفترض وجود إجماع دون مقارنة بين واجهة التفاعل والعينة العشوائية.',
        en: 'Unmeasured psychological generalization that assumes consensus without comparing prominent feeds to an organic baseline.',
      },
      soundAppliedDraft: {
        ar: '«رغم أن 64% من التفاعلات الظاهرة تحت منشورات الحسابات المركزية كانت مؤيدة، كشف الفحص العشوائي لـ 150 منشوراً لحسابات عادية خارج دائرة المؤثرين أن نسبة التأييد لم تتجاوز 18%.»',
        en: '"Although 64% of visible replies beneath central accounts’ posts expressed support, a random sample of 150 posts from ordinary accounts outside influencer circles showed only 18% support."',
      },
      appliedReason: {
        ar: 'يقارن بين مناخ الرأي الظاهر (64%) ومناخ الرأي في القاعدة العادية (18%) لكشف الفجوة.',
        en: 'Contrasts visible feed sentiment (64%) against ordinary baseline sentiment (18%) to expose the perception gap.',
      },
    },
    {
      id: 'empirical-scope',
      stage: {
        ar: '04 · مناقشة حدود النتائج',
        en: '04 · Discussing Empirical Scope',
      },
      flawedTheoreticalDraft: {
        ar: '«وبذلك نثبت أن الجمهور اقتنع فعلياً بهذا الرأي وتبنّاه في حياته اليومية.»',
        en: '"Thus we prove that the audience was genuinely persuaded and adopted this opinion in daily life."',
      },
      flawedReason: {
        ar: 'خلط منهجي بين تشوّه التعرّض البنيوي على المنصة وبين الإقناع النفسي طويل الأمد.',
        en: 'Conflates structural exposure distortion on a platform with internal psychological persuasion.',
      },
      soundAppliedDraft: {
        ar: '«تثبت المؤشرات وجود تشوه بنيوي في التعرض المحلي يضخّم حضور الأقلية المؤيدة (+46% فجوة ظهور)، غير أن التحقق من أثره النفسي في تغيير القناعات أو الصمت يتطلب استبياناً أو مقابلات معمّقة مع العينة.»',
        en: '"The indicators confirm a structural local-exposure distortion amplifying the supportive minority (+46% visibility gap); however, verifying whether this shifted personal beliefs or triggered silence requires survey or interview data."',
      },
      appliedReason: {
        ar: 'يلتزم بحدود أداة تحليل المضمون والشبكات ويقترح أداة ميدانية مكملة لقياس الأثر النفسي.',
        en: 'Respects content/network analysis boundaries and specifies the complementary instrument needed for psychological claims.',
      },
    },
  ],
  operationalizationMatrix: [
    {
      id: 'op-hubs',
      concept: {
        ar: 'قادة الرأي والحسابات المركزية (Opinion Leaders & Central Hubs)',
        en: 'Opinion Leaders & Central Hubs',
      },
      operationalDefinition: {
        ar: 'الحسابات الواقعة ضمن أعلى 10% من حيث عدد المتابعين أو درجة الترابط أو متوسط إعادة التغريد/المشاركة داخل الوسم.',
        en: 'Accounts ranking in the top 10% by follower count, network degree, or mean repost volume within the sampled discourse.',
      },
      measurableIndicators: {
        ar: 'نسبة الحسابات المركزية في العينة · حصة هذه الحسابات من إجمالي الظهور وإعادة النشر (%)',
        en: 'Share of central accounts (%) · Share of total impressions & reposts generated by top-10% accounts (%)',
      },
      collectionMethod: {
        ar: 'استخراج بيانات وصفية للحسابات + تصنيف طبقي حسب العتبة العددية للمتابعين',
        en: 'Account metadata extraction + stratified degree/follower thresholding',
      },
      referenceIds: ['katz-lazarsfeld-1955', 'barabasi-albert-1999'],
    },
    {
      id: 'op-prevalence',
      concept: {
        ar: 'الانتشار الفعلي للرأي (Actual Opinion Prevalence)',
        en: 'Actual Opinion Prevalence',
      },
      operationalDefinition: {
        ar: 'نسبة الحسابات الفردية الفريدة التي تتبنى الموقف (مؤيد / معارض / محايد) ضمن عينة عشوائية مستقلة عن الترويج.',
        en: 'Proportion of unique ordinary accounts expressing a stance (pro / anti / neutral) in an unweighted random baseline sample.',
      },
      measurableIndicators: {
        ar: 'نسبة المؤيدين الفعليين (p) مع استبعاد الحسابات المكررة أو الآلية',
        en: 'True supporter share (p) after deduplicating repeat posters and automated accounts',
      },
      collectionMethod: {
        ar: 'عينة عشوائية طبقية + استمارة تحليل مضمون بترميز ثلاثي للموقف',
        en: 'Stratified random sampling + 3-level stance content-analysis codebook',
      },
      referenceIds: ['lerman-2016'],
    },
    {
      id: 'op-local-exposure',
      concept: {
        ar: 'كثافة التعرض المحلي الظاهري (Perceived Local Exposure)',
        en: 'Perceived Local Exposure',
      },
      operationalDefinition: {
        ar: 'متوسط نسبة المنشورات المؤيدة التي يصادفها المستخدم العادي في التبويب الافتراضي (Top/Trending) أو داخل شبكة متابعيه المباشرة.',
        en: 'Share of pro-stance posts encountered by a typical observer in default Top/Trending feeds or immediate follow neighborhoods.',
      },
      measurableIndicators: {
        ar: 'نسبة المنشورات المؤيدة في أول 50 نتيجة ظهور · نسبة الدوائر التي يتجاوز فيها التأييد 50%',
        en: 'Pro-stance share in top 50 ranked posts · Share of neighborhoods with >50% local exposure',
      },
      collectionMethod: {
        ar: 'رصد واجهة المنصة (Top Feed) + تحليل شبكة التفاعلات الثنائية (Repost/Reply Graph)',
        en: 'Ranked feed audit (Top/Trending) + interaction-network graph mapping',
      },
      referenceIds: ['lerman-2016', 'feld-1991'],
    },
    {
      id: 'op-astroturfing',
      concept: {
        ar: 'التضخيم المنسّق وتمركز التفاعل (Coordinated Amplification & Concentration)',
        en: 'Coordinated Amplification & Concentration',
      },
      operationalDefinition: {
        ar: 'تكرار النشر المتزامن أو تمركز إعادة المشاركة حول مجموعة ضيقة من الحسابات خلال نوافذ زمنية قصيرة.',
        en: 'Synchronized posting bursts or concentration of reposts around a tight cluster of accounts within short time windows.',
      },
      measurableIndicators: {
        ar: 'معامل التمركز (نسبة التفاعل لأعلى 5% حسابات) · التزامن الزمني للنشر (≤ 60 ثانية)',
        en: 'Concentration ratio (top 5% interaction share) · Temporal burst synchrony (≤ 60s)',
      },
      collectionMethod: {
        ar: 'تحليل السلاسل الزمنية للطوابع الزمنية + فحص تشابه النصوص والوسوم',
        en: 'Timestamp burst analysis + cross-account text and hashtag co-occurrence checks',
      },
      referenceIds: ['keller-2020'],
    },
    {
      id: 'op-climate-gap',
      concept: {
        ar: 'مؤشر فجوة مناخ الرأي العام (Opinion Climate Gap)',
        en: 'Opinion Climate Gap',
      },
      operationalDefinition: {
        ar: 'الفارق الحسابي بين نسبة التأييد الظاهرة في الواجهة أو لدى عينة من الجمهور وبين نسبة التأييد الفعلي في القاعدة العادية.',
        en: 'Arithmetic difference between perceived support in prominent feeds (or audience estimates) and actual support in the baseline sample.',
      },
      measurableIndicators: {
        ar: 'فجوة الإدراك (Δ = الظهور المحلي % − الانتشار الفعلي %) · معدل الإحجام عن التعليق',
        en: 'Perception gap (Δ = local visibility % − baseline prevalence %) · Self-censorship / silence rate',
      },
      collectionMethod: {
        ar: 'مقارنة نتائج تحليل المضمون باستبيان قصير لقياس تقدير الجمهور للرأي السائد',
        en: 'Triangulating content analysis metrics with a brief audience perception survey',
      },
      referenceIds: ['noelle-neumann-1974', 'lerman-2016'],
    },
  ],
  caseStudy: {
    title: {
      ar: 'دراسة حالة نموذجية: تحليل وسم نقاشي حول قرار خدمي/جامعي عام على منصات التواصل',
      en: 'Worked Case Study: Analyzing a Public-Service / University Policy Hashtag Debate',
    },
    contextNote: {
      ar: 'ملاحظة منهجية: تمثّل هذه الحالة قالباً تعليمياً توضيحياً لخطوات البحث التطبيقي (ببيانات تمثيلية محايدة)، ولا تشير إلى واقعة سياسية بعينها.',
      en: 'Methodological note: This case study provides a neutral, illustrative thesis template demonstrating operational procedures rather than reporting a specific real-world political event.',
    },
    steps: [
      {
        stepNumber: '01',
        title: {
          ar: '01 · الإشكالية والتساؤل التطبيقي',
          en: '01 · Research Problem & Applied Question',
        },
        content: {
          ar: 'عند متابعة وسمٍ نقاشي حول تعديل جدول أو رسم خدمي جامعي، يبدو للوهلة الأولى أن الغالبية الكاسحة تؤيد المقترح، بينما تشير النقاشات الميدانية إلى فتورٍ أو تحفّظ واسع. يصوغ الباحث التساؤل الإجرائي الآتي:',
          en: 'When observing an online hashtag debate over a university or public-service policy update, the feed initially suggests overwhelming endorsement, whereas offline conversations sound cautious. The researcher frames a testable question:',
        },
        exampleBox: {
          ar: '«هل يعكس الزخم الظاهري للوسم تأييداً فعلياً واسعاً بين الطلبة، أم أنه ناتج عن وهم الأغلبية بفعل تمركز النشر لدى فئة محدودة من الحسابات المؤثرة؟»',
          en: '"Does the visible momentum under the hashtag reflect broad actual support among students, or is it a Majority Illusion driven by posting concentration among a small tier of central accounts?"',
        },
      },
      {
        stepNumber: '02',
        title: {
          ar: '02 · الفرضيات الإجرائية القابلة للاختبار',
          en: '02 · Testable Operational Hypotheses',
        },
        content: {
          ar: 'بدلاً من فرضيات عامة غير قابلة للقياس، يربط الباحث الإطار النظري بمتغيرات محددة قابلة للرفض أو القبول إحصائياً:',
          en: 'Instead of vague claims, the researcher translates theoretical expectations into falsifiable operational hypotheses:',
        },
        exampleBox: {
          ar: 'H1: توجد فروق ذات دلالة في حصة الظهور وإعادة النشر بين الحسابات المركزية والعادية لصالح الفئة الأولى. H2: ترتفع نسبة التعرّض للموقف المؤيد في الواجهة الظاهرة مقارنةً بنسبة التأييد الفعلي في العينة العشوائية للحسابات العادية.',
          en: 'H1: Central accounts capture a disproportionately higher share of reposts and feed visibility than ordinary accounts. H2: Apparent pro-policy support in top-ranked feeds significantly exceeds baseline support in an unweighted random sample.',
        },
        referenceIds: ['lerman-2016', 'katz-lazarsfeld-1955'],
      },
      {
        stepNumber: '03',
        title: {
          ar: '03 · مجتمع البحث، العينة، وأداة الجمع',
          en: '03 · Population, Sampling & Data Collection',
        },
        content: {
          ar: 'يحدّد الباحث إطاراً زمنياً واضحاً (7 أيام متصلة منذ إطلاق القرار) ويجمع طبقتين للمقارنة المنهجية عبر استمارة تحليل مضمون رقمية محكّمة:',
          en: 'The researcher defines a 7-day observation window from policy announcement and draws two comparable layers coded via a standardized content-analysis sheet:',
        },
        exampleBox: {
          ar: 'طبقة أ (واجهة الظهور — Top/Trending): أعلى 100 منشور تفاعلاً وظهوراً في الوسم. طبقة ب (القاعدة العادية — Organic Baseline): عينة عشوائية من 150 منشوراً لحسابات فردية عادية (< 1k متابع) منشورة في الفترة الزمنية نفسها.',
          en: 'Layer A (Top/Trending): Top 100 most visible/engaged posts in the hashtag. Layer B (Organic Baseline): Random sample of 150 posts from ordinary individual accounts (< 1k followers) published during the same 7-day window.',
        },
      },
      {
        stepNumber: '04',
        title: {
          ar: '04 · خطوات التحليل الكمي والكيفي',
          en: '04 · Quantitative & Qualitative Analysis Steps',
        },
        content: {
          ar: 'تُرمَّز المنشورات في كلتا الطبقتين إلى ثلاث فئات موقف (مؤيد / معارض / محايد) بعد حساب معامل الثبات بين المحكّمين، ثم تُحسب حصة الحسابات المركزية ومؤشرات التضخيم المنسّق:',
          en: 'Posts across both layers are coded for stance (pro / anti / neutral) after verifying inter-coder reliability, followed by hub concentration and coordination checks:',
        },
        exampleBox: {
          ar: 'كشفت المقارنة أن 10% فقط من الحسابات (الحسابات المركزية) أنتجت 68% من الظهور المؤيد في الطبقة أ، بينما لم تتجاوز نسبة التأييد الفعلي في الطبقة ب حدود 10%، مع رصد موجات إعادة نشر متزامنة في الدقائق العشرين الأولى.',
          en: 'Comparison revealed that 10% of accounts (central hubs) accounted for 68% of visible endorsement in Layer A, whereas baseline support in Layer B was only 10%, accompanied by synchronized repost bursts in the opening 20 minutes.',
        },
        referenceIds: ['keller-2020'],
      },
      {
        stepNumber: '05',
        title: {
          ar: '05 · نموذج صياغة النتائج التطبيقية ومناقشتها',
          en: '05 · Writing & Interpreting Applied Findings',
        },
        content: {
          ar: 'تُعرض النتائج بصياغة أكاديمية منضبطة تربط الأرقام بالتفسير الاتصالي مع الإقرار الصريح بحدود الاستنتاج البنيوي:',
          en: 'Findings are written up by linking quantified gaps back to communication theory while explicitly stating structural boundaries:',
        },
        exampleBox: {
          ar: '«تشير الفجوة البالغة +58 نقطة مئوية بين الظهور في واجهة الوسم (68%) والانتشار في القاعدة العادية (10%) إلى تحقق وهم الأغلبية وفق نموذج Lerman وآخرون (2016)؛ وهو ما يهيّئ بيئةً إدراكيةً قد تدفع المعارضين إلى الإحجام عن التعبير وفق آلية لولب الصمت لدى Noelle-Neumann (1974). غير أن الجزم بوقوع الصمت الفعلي لدى الطلبة يستدعي استكمال الدراسة باستبيان ميداني.»',
          en: '"The +58 percentage-point gap between prominent feed visibility (68%) and baseline prevalence (10%) demonstrates a Majority Illusion consistent with Lerman et al. (2016), creating a perceptual climate capable of triggering Noelle-Neumann’s (1974) Spiral of Silence. Confirming actual behavioral self-censorship among students remains a subject for follow-up survey research."',
        },
        referenceIds: ['lerman-2016', 'noelle-neumann-1974'],
      },
    ],
    labPreset: {
      topology: 'scale-free',
      strategy: 'hubs',
      prevalence: 10,
      assortativity: 'default',
      xRay: true,
    },
  },
  checklist: [
    {
      id: 'chk-no-past-tense-theory',
      criterion: {
        ar: 'تجنّبتُ تكرار التعريف النظري للظاهرة بصيغة الماضي واستبدلتُه بأرقام من عينتي.',
        en: 'I replaced past-tense theoretical summaries with quantified evidence from my own dataset.',
      },
      explanation: {
        ar: 'القارئ ينتظر في الجانب التطبيقي نسبةً، وعدداً، وتوزيعاً مستخلصاً من بياناتك لا إعادة شرحٍ للنظرية.',
        en: 'Applied chapters require counts, proportions, and distributions drawn from your sample rather than literature restatements.',
      },
    },
    {
      id: 'chk-operational-threshold',
      criterion: {
        ar: 'عرّفتُ «قادة الرأي / الحسابات المركزية» بعتبة رقمية واضحة وقابلة للتحقق.',
        en: 'I defined "opinion leaders / central accounts" with a clear, auditable numeric threshold.',
      },
      explanation: {
        ar: 'مثال: أعلى 10% من الحسابات متابعةً أو الحسابات التي تتجاوز عتبة متابعين محددة داخل العينة.',
        en: 'Example: top 10% of accounts by follower count or degree centrality within the collected sample.',
      },
    },
    {
      id: 'chk-baseline-comparison',
      criterion: {
        ar: 'قارنتُ بين طبقة الظهور الأعلى (Top/Trending) وعينة عشوائية من القاعدة العادية.',
        en: 'I compared top-ranked/prominent feeds against an unweighted organic baseline sample.',
      },
      explanation: {
        ar: 'لا يمكن كشف وهم الأغلبية بفحص المنشورات الرائجة وحدها؛ المقارنة هي التي تكشف الفجوة.',
        en: 'Majority Illusion cannot be detected from trending feeds alone; the baseline comparison exposes the gap.',
      },
    },
    {
      id: 'chk-distinction-scope',
      criterion: {
        ar: 'ميّزتُ بوضوح بين «التضخيم البنيوي للظهور» وبين «الاقتناع النفسي الفعلي» في تفسير النتائج.',
        en: 'I clearly distinguished structural visibility distortion from psychological persuasion in my conclusions.',
      },
      explanation: {
        ar: 'تحليل الشبكات والمحتوى يثبت تشوّه التعرّض، بينما يتطلب قياس القناعة أو الصمت استبياناً أو مقابلات.',
        en: 'Network/content metrics establish exposure distortion; internal attitude or silence claims require audience instruments.',
      },
    },
    {
      id: 'chk-citation-tieback',
      criterion: {
        ar: 'ربطتُ كل مؤشر كمي في المناقشة بمرجعه العلمي الأصلي وبحدود الدراسة.',
        en: 'I tied each empirical indicator in the discussion back to its primary citation and scope limits.',
      },
      explanation: {
        ar: 'التحليل الرصين يجمع بين دقة الإحصاء الوصفي ووضوح التأصيل المرجعي وتواضع التعميم.',
        en: 'Rigorous applied analysis pairs accurate descriptive figures with clear scholarly attribution and bounded claims.',
      },
    },
  ],
};

