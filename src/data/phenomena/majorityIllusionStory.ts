import type { Language } from '../../types/platform';
import type {
  BilingualText,
  PhenomenonAppliedGuide,
} from '../../types/phenomenon';

export type ConceptPinId = 'opinion-leaders' | 'immediate-env' | 'climate-gap';

export interface ConceptPinContent {
  id: ConceptPinId;
  pinSymbol: '①' | '②' | '③';
  shortLabel: BilingualText;
  termAr: string;
  termEn: string;
  meaning: BilingualText;
  everydayExample: BilingualText;
  referenceIds: readonly string[];
}

export type StoryChapterId = 'two-step' | 'majority-illusion' | 'spiral-silence';

export interface StoryChapterContent {
  id: StoryChapterId;
  chapterNumber: '1' | '2' | '3';
  titleAr: string;
  titleEn: string;
  coreIdea: BilingualText;
  connectionNote: BilingualText;
  secondaryTerm?: BilingualText;
  referenceIds: readonly string[];
}

export type ReflexivityOptionId = 'leaders-echo' | 'silent-assumption';

export interface ReflexivityOptionContent {
  id: ReflexivityOptionId;
  promptPill: BilingualText;
  insight: BilingualText;
}

export interface MajorityIllusionPedagogicalTheoryContent {
  masthead: {
    eyebrow: string;
    titleAr: string;
    titleEn: string;
    subtitle: string;
  };
  station01: {
    index: string;
    title: string;
    tabScreen: string;
    tabReality: string;
    panelATitle: string;
    panelACaption: string;
    panelBTitle: string;
    panelBCaption: string;
    bridgeLine: string;
    svg: {
      screenHeader: string;
      leaderLine: string;
      repostLine: string;
      quietLine: string;
      societyLabel: string;
    };
  };
  station02: {
    index: string;
    title: string;
    subtitle: string;
    meaningLabel: string;
    exampleLabel: string;
    referencesLabel: string;
    svg: {
      zone1Label: string;
      zone2Label: string;
      zone3Label: string;
      consensusCloud: string;
    };
  };
  station03: {
    index: string;
    title: string;
    subtitle: string;
    connectionLabel: string;
    tapHint: string;
    boundaryPrefix: string;
    boundaryText: string;
  };
  station04: {
    index: string;
    title: string;
    question: string;
    endnotesLabel: string;
    openAllLabel: string;
    handoffEyebrow: string;
    handoffTitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

export const CONCEPT_PINS: readonly ConceptPinContent[] = [
  {
    id: 'opinion-leaders',
    pinSymbol: '①',
    shortLabel: {
      ar: 'قادة الرأي',
      en: 'Opinion Leaders',
    },
    termAr: 'قادة الرأي',
    termEn: 'Opinion Leaders',
    meaning: {
      ar: 'أصوات وحسابات تحظى بمتابعة واسعة وحضور متكرر، فتتولّى ترشيح القضايا وإبرازها لجمهور عريض.',
      en: 'Widely followed voices and accounts that filter public messages and bring select issues into broad view.',
    },
    everydayExample: {
      ar: 'إعلامي معروف أو صانع محتوى يتابعه الآلاف يعيد نشر رأيٍ عابر، فيظهر هذا الرأي فجأة في شاشات متابعين لم يبحثوا عنه.',
      en: 'A well-known journalist or creator reposts a niche opinion, abruptly placing it across the daily screens of followers who never sought it out.',
    },
    referenceIds: ['katz-lazarsfeld-1955', 'barabasi-albert-1999'],
  },
  {
    id: 'immediate-env',
    pinSymbol: '②',
    shortLabel: {
      ar: 'البيئة الاتصالية المباشرة',
      en: 'Immediate Environment',
    },
    termAr: 'البيئة الاتصالية المباشرة',
    termEn: 'Immediate Communicative Environment',
    meaning: {
      ar: 'الدائرة المحدودة من الأصدقاء والصفحات التي نتابعها يومياً، ونراقب من خلالها النقاش العام بدل رؤية المجتمع كله.',
      en: 'The narrow daily circle of friends and pages we follow, through which we observe public conversation instead of seeing society as a whole.',
    },
    everydayExample: {
      ar: 'قائمة الحسابات التي تفتح عليها هاتفك كل صباح؛ فهي تمثّل نافذتك الوحيدة على ما يبدو مهمّاً أو شائعاً لدى الناس.',
      en: 'The feed of accounts you open every morning—acting as your sole window into what people seem to care about.',
    },
    referenceIds: ['feld-1991'],
  },
  {
    id: 'climate-gap',
    pinSymbol: '③',
    shortLabel: {
      ar: 'فجوة مناخ الرأي العام',
      en: 'Opinion Climate Gap',
    },
    termAr: 'فجوة مناخ الرأي العام',
    termEn: 'Perceived vs. Actual Opinion Climate',
    meaning: {
      ar: 'المسافة بين ما يشعر به الفرد بوصفه «رأي الأغلبية» مما يتكرر أمامه، وبين التوزع الفعلي للآراء في المجتمع.',
      en: 'The distance between what an individual senses as the prevailing majority view and how opinions are actually distributed across society.',
    },
    everydayExample: {
      ar: 'رؤية منشورات متشابهة طوال الأسبوع توحي لك بأن «الجميع متفق على هذا الموقف»، بينما تبقى القناعة الحقيقية محصورةً في قلة.',
      en: 'Seeing similar posts all week creates the feeling that "everyone agrees," even when real conviction remains limited to a small minority.',
    },
    referenceIds: ['lerman-2016'],
  },
];

export const THEORY_STORY_CHAPTERS: readonly StoryChapterContent[] = [
  {
    id: 'two-step',
    chapterNumber: '1',
    titleAr: 'تدفق الاتصال على مرحلتين',
    titleEn: 'Two-Step Flow',
    coreIdea: {
      ar: 'لا تصل الرسائل الإعلامية إلى الجمهور دفعةً واحدة؛ بل يلتقطها قادة الرأي أولاً ويعيدون تداولها داخل دوائرهم.',
      en: 'Media messages rarely reach everyone directly; opinion leaders pick them up first and relay them into everyday circles.',
    },
    connectionNote: {
      ar: 'في المنصات الرقمية، يقوم المؤثرون والحسابات البارزة بدور البوابة الأولى التي تمنح الرأي حضوراً متكرراً.',
      en: 'On social platforms, prominent creators and journalists act as the first relay that gives a viewpoint repeated presence.',
    },
    referenceIds: ['katz-lazarsfeld-1955'],
  },
  {
    id: 'majority-illusion',
    chapterNumber: '2',
    titleAr: 'وهم الأغلبية',
    titleEn: 'Majority Illusion',
    secondaryTerm: {
      ar: 'وقد يقوى بالتضخيم المنسّق',
      en: 'Reinforced by Coordinated Amplification',
    },
    coreIdea: {
      ar: 'حين يتصدّر رأيّ نادر شاشات المتابعين عبر قادة الرأي أو النشر المتزامن، تظنّ كل دائرة أن هذا الرأي هو السائد.',
      en: 'When a rare view dominates screens through central voices or synchronized posting, ordinary feeds mistake it for consensus.',
    },
    connectionNote: {
      ar: 'هنا يتكوّن التفاوت: الرسالة لم تنتشر في المجتمع كله، بل تكرّرت في نوافذ المشاهدة اليومية فبدت أغلبيةً.',
      en: 'Here the gap opens: the message did not spread across all of society, yet it repeated inside daily feed windows.',
    },
    referenceIds: ['lerman-2016', 'keller-2020'],
  },
  {
    id: 'spiral-silence',
    chapterNumber: '3',
    titleAr: 'لولب الصمت',
    titleEn: 'Spiral of Silence',
    coreIdea: {
      ar: 'عندما يعتقد الجمهور أن الأغلبية تسير في اتجاه واحد، يميل أصحاب الرأي الآخر إلى التردّد والصمت خشية العزلة.',
      en: 'Once people sense that a single view dominates the public mood, dissenters tend to step back and stay quiet to avoid isolation.',
    },
    connectionNote: {
      ar: 'كلما تراجعت الأصوات الهادئة عن التعبير، زادت سطوة الصوت الأعلى حضوراً واكتملت حلقة الانطباع العام.',
      en: 'As quieter voices step back from speaking openly, the loudest visible voice feels even more dominant.',
    },
    referenceIds: ['noelle-neumann-1974'],
  },
];

export const REFLEXIVITY_OPTIONS: readonly ReflexivityOptionContent[] = [
  {
    id: 'leaders-echo',
    promptPill: {
      ar: 'لأنني رأيته يتكرر لدى حسابات بارزة أتابعها',
      en: 'Because prominent accounts I follow kept posting it',
    },
    insight: {
      ar: 'هذا بالضبط أثر «البيئة الاتصالية المباشرة»: قلةٌ من قادة الرأي تملأ نافذتك اليومية، فتبدو وكأنها صوت المجتمع كله.',
      en: 'That is your Immediate Environment at work: a handful of Opinion Leaders fill your feed window and feel like the whole public.',
    },
  },
  {
    id: 'silent-assumption',
    promptPill: {
      ar: 'ظننتُ أن هدوء الآخرين يعني موافقتهم',
      en: 'Because everyone else seemed quiet, I assumed agreement',
    },
    insight: {
      ar: 'هنا يلتقي «وهم الأغلبية» مع «لولب الصمت»: هدوء الأغلبية لا يعني غياب الرأي المختلف، بل قد يكون تردداً أمام إجماع ظاهري.',
      en: 'This is where Majority Illusion meets the Spiral of Silence: public quietness often reflects hesitation rather than genuine agreement.',
    },
  },
];

export const MAJORITY_ILLUSION_THEORY_COPY: Record<
  Language,
  MajorityIllusionPedagogicalTheoryContent
> = {
  ar: {
    masthead: {
      eyebrow: '01 · THEORETICAL FRAMEWORK · MEDIA & COMMUNICATION',
      titleAr: 'وهم الأغلبية',
      titleEn: 'Majority Illusion',
      subtitle:
        'كيف يتحوّل رأي قلّةٍ حاضرةٍ بقوة في خلاصاتنا اليومية إلى انطباع عامّ بأن الجميع يوافق عليه.',
    },
    station01: {
      index: 'A',
      title: 'لماذا نصدّق ما نراه على الشاشة؟',
      tabScreen: 'على شاشة هاتفك',
      tabReality: 'في الواقع حولك',
      panelATitle: 'على شاشة هاتفك',
      panelACaption: 'أصوات متكررة تتصدّر المشهد',
      panelBTitle: 'في الواقع حولك',
      panelBCaption: 'الرأي نفسه نادر في المجتمع الفعلي',
      bridgeLine:
        'العين ترى النافذة الضيقة أمامها… فتظنها صورة المجتمع بأكمله.',
      svg: {
        screenHeader: 'خلاصتك اليومية',
        leaderLine: 'حساب بارز · موقف متكرر',
        repostLine: 'إعادة نشر واسعة',
        quietLine: 'حديث يومي هادئ',
        societyLabel: 'الحياة اليومية المشتركة',
      },
    },
    station02: {
      index: 'C',
      title: 'أين تولد هذه الفجوة؟',
      subtitle:
        'اضغط على أي علامة لاستكشاف المفاهيم الاتصالية الثلاثة التي تصنع هذا الانطباع.',
      meaningLabel: 'المعنى الاتصالي',
      exampleLabel: 'مثال يومي',
      referencesLabel: 'المرجع العلمي',
      svg: {
        zone1Label: 'قادة الرأي',
        zone2Label: 'البيئة المباشرة',
        zone3Label: 'فجوة المناخ العام',
        consensusCloud: 'انطباع بإجماع عام',
      },
    },
    station03: {
      index: 'B',
      title: 'رحلة الفكرة: من التلقّي اليومي إلى الصمت العام',
      subtitle:
        'ثلاثة فصول متصلة تشرح كيف ينتقل الأثر من شاشة الفرد إلى مناخ الرأي العام.',
      connectionLabel: 'صلة الوصل بالواقع',
      tapHint: 'اضغط على أي فصل لقراءة صلته بالواقع',
      boundaryPrefix: 'حدود النظرية:',
      boundaryText:
        'تفسّر هذه المفاهيم لماذا تبدو الأقلية أكبر مما هي عليه في خلاصاتنا؛ لكنها لا تعني وحدها أن الجمهور قد اقتنع أو التزم الصمت بالفعل.',
    },
    station04: {
      index: '04',
      title: 'وقفة تأمّل: راقب نافذتك الرقمية',
      question:
        'فكّر في آخر موضوع شعرتَ أنه «حديث الجميع» على منصات التواصل؛ لماذا تشكّل هذا الانطباع لديك؟',
      endnotesLabel: 'المصادر الأساسية للدرس:',
      openAllLabel: 'قاعدة المصادر الكاملة',
      handoffEyebrow: 'الخطوة التالية · التجربة الحية',
      handoffTitle: 'اختبر هذا الأثر بنفسك داخل المختبر التفاعلي أو الدليل التطبيقي',
      primaryCta: 'انتقل إلى 02 · المختبر التفاعلي',
      secondaryCta: 'انتقل إلى 03 · الدليل التطبيقي',
    },
  },
  en: {
    masthead: {
      eyebrow: '01 · THEORETICAL FRAMEWORK · MEDIA & COMMUNICATION',
      titleAr: 'Majority Illusion',
      titleEn: 'Majority Illusion',
      subtitle:
        'How a view held by a vocal few in our daily feeds turns into a quiet impression that everyone agrees.',
    },
    station01: {
      index: 'A',
      title: 'Why Do We Trust What Appears on Screen?',
      tabScreen: 'On Your Phone Screen',
      tabReality: 'In Reality Around You',
      panelATitle: 'On Your Phone Screen',
      panelACaption: 'Repeated voices fill your feed',
      panelBTitle: 'In Reality Around You',
      panelBCaption: 'The same view is rare in actual society',
      bridgeLine:
        'The eye sees only the narrow window in front of it—and mistakes it for the whole room.',
      svg: {
        screenHeader: 'Your Daily Feed',
        leaderLine: 'Prominent Voice · Repeated View',
        repostLine: 'Widely Shared Repost',
        quietLine: 'Quiet Everyday Topic',
        societyLabel: 'Everyday Shared Life',
      },
    },
    station02: {
      index: 'C',
      title: 'Where Does This Gap Begin?',
      subtitle:
        'Select any marker on the diagram or below to explore the three core communication concepts behind the illusion.',
      meaningLabel: 'Communication Meaning',
      exampleLabel: 'Everyday Example',
      referencesLabel: 'Academic Source',
      svg: {
        zone1Label: 'Opinion Leaders',
        zone2Label: 'Immediate Feed',
        zone3Label: 'Climate Gap',
        consensusCloud: 'Apparent Consensus',
      },
    },
    station03: {
      index: 'B',
      title: 'The Theory Story: From Daily Exposure to Public Silence',
      subtitle:
        'Three connected chapters explaining how visibility travels from personal screens to the public opinion climate.',
      connectionLabel: 'Real-World Connection',
      tapHint: 'Select any chapter to read its real-world link',
      boundaryPrefix: 'Conceptual Boundary:',
      boundaryText:
        'These frameworks explain why a minority looks larger in our feeds; they do not by themselves prove psychological persuasion or actual silence.',
    },
    station04: {
      index: '04',
      title: 'Reflexivity Pause: Observe Your Own Feed',
      question:
        'Think of the last topic that felt like "everyone was talking about it" online—what shaped that impression for you?',
      endnotesLabel: 'Core readings behind this lesson:',
      openAllLabel: 'Open References Database',
      handoffEyebrow: 'NEXT PILLAR · HANDS-ON EXPLORATION',
      handoffTitle:
        'See how this communication effect behaves in the live lab or applied guide',
      primaryCta: 'Go to 02 · Interactive Lab',
      secondaryCta: 'Go to 03 · Applied Guide',
    },
  },
};

export const THEORY_ENDNOTE_IDS: readonly string[] = [
  'lerman-2016',
  'katz-lazarsfeld-1955',
  'noelle-neumann-1974',
  'feld-1991',
  'barabasi-albert-1999',
  'keller-2020',
];


export const MAJORITY_ILLUSION_APPLIED_GUIDE: PhenomenonAppliedGuide = {
  subtitle: {
    ar: 'الخطأ الأشهر في البحوث هو إعادة كتابة النظرية بصيغة الماضي؛ جرّب الأدوات الثلاث أدناه لتنتقل من التنظير إلى القياس الفعلي.',
    en: 'The most common thesis mistake is retelling theory in past tense; use the three interactive tools below to move from theory to empirical measurement.',
  },
  problemFraming: {
    ar: 'بدل الاكتفاء بوصف الظاهرة نظرياً، استخدم هذه المحطات لتحويل كل مفهوم إلى مؤشر قابل للرصد والقياس في عينتك.',
    en: 'Instead of restating theory, use these stations to translate each communication concept into a measurable empirical indicator.',
  },
  contrasts: [
    {
      id: 'sample-framing',
      stage: {
        ar: '01 · توصيف الظاهرة في العينة',
        en: '01 · Framing the Phenomenon in the Sample',
      },
      shortLabel: {
        ar: '01 · توصيف العينة',
        en: '01 · Sample',
      },
      flawedTheoreticalDraft: {
        ar: '«أثبتت دراستنا أن وهم الأغلبية ظاهرة خطيرة تجعل الأقلية تبدو كأغلبية في مواقع التواصل الاجتماعي.»',
        en: '"Our study proved that the Majority Illusion is a dangerous phenomenon that makes a minority appear as a majority on social media."',
      },
      flawedReason: {
        ar: 'تكرار نظري بصيغة الماضي دون حجم عينة أو أي مؤشر مستخرج من البيانات.',
        en: 'Past-tense theoretical repetition with no sample size or empirical metric.',
      },
      soundAppliedDraft: {
        ar: '«أظهر تحليل 240 منشوراً ضمن الوسم أن 11% فقط من الحسابات الناشرة (14 حساباً مركزياً) استحوذت على 71% من إجمالي إعادة النشر والظهور المرئي في العينة.»',
        en: '"Analysis of 240 posts under the hashtag showed that just 11% of publishing accounts (14 central accounts) generated 71% of total reposts and visible exposure."',
      },
      appliedReason: {
        ar: 'يحدّد حجم العينة بدقة، وحصة الحسابات المركزية، وفجوة الظهور بالأرقام.',
        en: 'Specifies exact sample size, central actor share, and quantified visibility skew.',
      },
      proofChips: [
        { ar: 'حجم عينة محدد (240 منشوراً)', en: 'Defined sample (240 posts)' },
        { ar: 'مؤشر تمركز مقاس (11% ← 71%)', en: 'Measured skew (11% → 71%)' },
      ],
    },
    {
      id: 'opinion-leaders',
      stage: {
        ar: '02 · تحليل دور قادة الرأي',
        en: '02 · Analyzing Opinion Leaders',
      },
      shortLabel: {
        ar: '02 · قادة الرأي',
        en: '02 · Opinion Leaders',
      },
      flawedTheoreticalDraft: {
        ar: '«يلعب المؤثرون وقادة الرأي دوراً كبيراً في توجيه الجمهور كما أوضح كاتز ولازارسفيلد في نظرية التدفق على مرحلتين.»',
        en: '"Influencers and opinion leaders play a major role in guiding the public, as Katz and Lazarsfeld explained in the Two-Step Flow theory."',
      },
      flawedReason: {
        ar: 'استشهاد نظري عام لم يُختبر إجرائياً على حسابات العينة أو توقيت النشر.',
        en: 'Generic literature citation never operationalized or tested on the dataset.',
      },
      soundAppliedDraft: {
        ar: '«بتصنيف الحسابات إلى مركزية (> 20k متابع) وعادية (< 1k)، تبيّن أن 9 من أصل 10 منشورات تصدّرت واجهة الوسم صدرت عن الفئة الأولى خلال الساعات الست الأولى.»',
        en: '"Grouping accounts into central (> 20k followers) vs. ordinary (< 1k) tiers showed 9 of the top 10 ranked hashtag posts came from central accounts in the first 6 hours."',
      },
      appliedReason: {
        ar: 'يعرّف «قادة الرأي» بعتبة رقمية واضحة ويقارن حضورهم زمنياً داخل الواجهة.',
        en: 'Defines opinion leaders by a numeric threshold and tracks their early feed share.',
      },
      proofChips: [
        { ar: 'عتبة متابعين واضحة (> 20k)', en: 'Clear follower threshold (> 20k)' },
        { ar: 'نسبة تصدّر زمني مقاسة (9/10)', en: 'Early feed dominance (9/10)' },
      ],
    },
    {
      id: 'perceived-climate',
      stage: {
        ar: '03 · قراءة مناخ الرأي العام والتعليقات',
        en: '03 · Measuring Perceived Opinion Climate',
      },
      shortLabel: {
        ar: '03 · التعليقات والمناخ',
        en: '03 · Opinion Climate',
      },
      flawedTheoreticalDraft: {
        ar: '«شعر المستخدمون أن الجميع يؤيد القرار بسبب وجود إجماع كبير على المنصة.»',
        en: '"Users felt that everyone supported the decision because there was strong consensus across the platform."',
      },
      flawedReason: {
        ar: 'تعميم نفسي غير مقاس يفترض الإجماع دون مقارنة بالعينة العشوائية.',
        en: 'Unmeasured psychological generalization assuming consensus without a baseline check.',
      },
      soundAppliedDraft: {
        ar: '«رغم أن 71% من المنشورات المئة المتصدّرة كانت مؤيدة، كشف الفحص العشوائي لـ 150 منشوراً لحسابات عادية أن نسبة التأييد لم تتجاوز 18%.»',
        en: '"While 71% of the top 100 ranked posts expressed support, a random baseline of 150 posts from ordinary accounts showed only 18% support."',
      },
      appliedReason: {
        ar: 'يقارن مناخ الواجهة الظاهرة (71%) بمناخ القاعدة العادية (18%) لكشف الفجوة.',
        en: 'Contrasts top-feed visibility (71%) with organic baseline support (18%).',
      },
      proofChips: [
        { ar: 'مقارنة طبقتين (ظاهر vs عادي)', en: 'Two-layer check (top vs. baseline)' },
        { ar: 'فجوة مناخ مقاسة (53 نقطة)', en: 'Measured climate gap (53 points)' },
      ],
    },
    {
      id: 'empirical-scope',
      stage: {
        ar: '04 · مناقشة حدود النتائج',
        en: '04 · Discussing Empirical Scope',
      },
      shortLabel: {
        ar: '04 · حدود النتائج',
        en: '04 · Empirical Scope',
      },
      flawedTheoreticalDraft: {
        ar: '«وبذلك نثبت أن الجمهور اقتنع فعلياً بهذا الرأي وتبنّاه في حياته اليومية.»',
        en: '"Thus we prove that the audience was genuinely persuaded and adopted this opinion in daily life."',
      },
      flawedReason: {
        ar: 'خلط منهجي بين تشوّه الظهور الرقمي وبين الإقناع النفسي طويل الأمد.',
        en: 'Conflates structural exposure skew with internal psychological persuasion.',
      },
      soundAppliedDraft: {
        ar: '«تثبت المؤشرات تشوهاً بنيوياً في التعرّض المحلي (فجوة ظهور قدرها 53 نقطة مئوية)، غير أن التحقق من تغيّر القناعات أو الصمت الفعلي يتطلب استبياناً أو مقابلات معمّقة.»',
        en: '"Indicators confirm a structural exposure distortion (a 53-point visibility gap); however, verifying attitude change or actual silence requires a follow-up survey or interviews."',
      },
      appliedReason: {
        ar: 'يلتزم بحدود تحليل المضمون ويحدّد الأداة الميدانية اللازمة للادعاء النفسي.',
        en: 'Respects content-analysis limits and specifies the instrument needed for attitude claims.',
      },
      proofChips: [
        { ar: 'فصل بين البنية والاقتناع', en: 'Separates structure from persuasion' },
        { ar: 'حدود تعميم منضبطة', en: 'Bounded empirical scope' },
      ],
    },
  ],
  operationalizationMatrix: [
    {
      id: 'op-hubs',
      shortLabel: {
        ar: 'قادة الرأي',
        en: 'Opinion Leaders',
      },
      concept: {
        ar: 'قادة الرأي والحسابات المركزية (Opinion Leaders)',
        en: 'Opinion Leaders & Central Hubs',
      },
      operationalDefinition: {
        ar: 'الحسابات الواقعة ضمن أعلى 10% من حيث عدد المتابعين أو حجم التفاعل داخل الوسم المدروس.',
        en: 'Accounts ranking in the top 10% by follower count or interaction volume within the sampled hashtag.',
      },
      measurableIndicators: {
        ar: 'حصة أعلى 10% من الحسابات من إجمالي الظهور وإعادة النشر (%)',
        en: 'Share of total impressions & reposts generated by top-10% accounts (%)',
      },
      collectionMethod: {
        ar: 'جرد البيانات الوصفية للحسابات + تصنيف طبقي حسب عتبة المتابعين',
        en: 'Account metadata audit + stratified follower-count thresholding',
      },
      referenceIds: ['katz-lazarsfeld-1955', 'barabasi-albert-1999'],
    },
    {
      id: 'op-prevalence',
      shortLabel: {
        ar: 'الانتشار الفعلي',
        en: 'Actual Prevalence',
      },
      concept: {
        ar: 'الانتشار الفعلي للرأي (Actual Prevalence)',
        en: 'Actual Opinion Prevalence',
      },
      operationalDefinition: {
        ar: 'نسبة الحسابات الفردية الفريدة المؤيدة في عينة عشوائية مستقلة عن خوارزمية التصدر.',
        en: 'Proportion of unique individual accounts supporting the stance in an unweighted random baseline sample.',
      },
      measurableIndicators: {
        ar: 'نسبة المؤيدين الفعليين (p) بعد استبعاد التكرار والحسابات الآلية',
        en: 'Baseline supporter share (p) after removing duplicates and automated posters',
      },
      collectionMethod: {
        ar: 'عينة عشوائية طبقية + استمارة تحليل مضمون بترميز ثلاثي للموقف',
        en: 'Stratified random sampling + 3-level stance content-analysis sheet',
      },
      referenceIds: ['lerman-2016'],
    },
    {
      id: 'op-local-exposure',
      shortLabel: {
        ar: 'التعرض المحلي',
        en: 'Local Exposure',
      },
      concept: {
        ar: 'التعرض المحلي الظاهري (Local Exposure)',
        en: 'Perceived Local Exposure',
      },
      operationalDefinition: {
        ar: 'نسبة المنشورات المؤيدة التي يصادفها المتلقي العادي في التبويب الرائج أو داخل دائرة متابعته.',
        en: 'Share of pro-stance posts encountered by an ordinary user in default Top/Trending feeds or follow circles.',
      },
      measurableIndicators: {
        ar: 'نسبة المنشورات المؤيدة ضمن أعلى 50 نتيجة ظهور في الواجهة الافتراضية',
        en: 'Pro-stance share across the top 50 ranked posts in default feeds (%)',
      },
      collectionMethod: {
        ar: 'رصد واجهة التبويب الرائج (Top Feed) + تتبع شبكة إعادة النشر',
        en: 'Default Top-feed audit + repost interaction graph mapping',
      },
      referenceIds: ['lerman-2016', 'feld-1991'],
    },
    {
      id: 'op-astroturfing',
      shortLabel: {
        ar: 'التضخيم المنسّق',
        en: 'Coordinated Amplification',
      },
      concept: {
        ar: 'التضخيم المنسّق (Coordinated Amplification)',
        en: 'Coordinated Amplification',
      },
      operationalDefinition: {
        ar: 'موجات نشر متزامنة أو تركيز التفاعل حول عنقود ضيق من الحسابات خلال نافذة زمنية وجيزة.',
        en: 'Synchronized posting bursts or repost concentration around a tight cluster within short time windows.',
      },
      measurableIndicators: {
        ar: 'حصة التفاعل لأعلى 5% حسابات · تزامن النشر خلال ≤ 60 ثانية',
        en: 'Top-5% interaction ratio · Posting burst synchrony (≤ 60s window)',
      },
      collectionMethod: {
        ar: 'تحليل الطوابع الزمنية + فحص تطابق النصوص والوسوم المرفقة',
        en: 'Timestamp burst clustering + cross-account text/hashtag matching',
      },
      referenceIds: ['keller-2020'],
    },
    {
      id: 'op-climate-gap',
      shortLabel: {
        ar: 'فجوة مناخ الرأي',
        en: 'Opinion Climate Gap',
      },
      concept: {
        ar: 'فجوة مناخ الرأي العام (Opinion Climate Gap)',
        en: 'Opinion Climate Gap',
      },
      operationalDefinition: {
        ar: 'الفارق الحسابي بين التأييد الظاهر في الواجهة الرائجة والتأييد الفعلي في القاعدة العادية.',
        en: 'Arithmetic gap between visible support in prominent feeds and baseline support among ordinary accounts.',
      },
      measurableIndicators: {
        ar: 'فجوة الإدراك (Δ = الظهور في الواجهة % − الانتشار الفعلي %)',
        en: 'Perception gap (Δ = prominent feed visibility % − baseline prevalence %)',
      },
      collectionMethod: {
        ar: 'مقارنة نتائج طبقتي تحليل المضمون أو ربطها باستبيان إدراك موجز',
        en: 'Two-layer content analysis comparison paired with a brief perception survey',
      },
      referenceIds: ['noelle-neumann-1974', 'lerman-2016'],
    },
  ],
  caseStudy: {
    title: {
      ar: 'دراسة حالة نموذجية: تحليل وسم نقاشي حول قرار خدمي/جامعي عام',
      en: 'Worked Case Study: Analyzing a Public-Service / University Policy Hashtag',
    },
    contextNote: {
      ar: 'مثال تعليمي: جميع الأرقام أدناه افتراضية، وضعت لتوضيح طريقة العرض لا بوصفها نتائج حقيقية.',
      en: 'Teaching example: every figure below is invented to show how to report results, not a real finding.',
    },
    steps: [
      {
        stepNumber: '01',
        shortLabel: {
          ar: '01 · الإشكالية',
          en: '01 · Problem',
        },
        title: {
          ar: 'الإشكالية والتساؤل التطبيقي',
          en: 'Research Problem & Applied Question',
        },
        content: {
          ar: 'تبدو واجهة الوسم مؤيدةً للقرار الجامعي، بينما يسود التحفّظ في النقاش المباشر؛ فيصوغ الباحث تساؤلاً قابلاً للقياس:',
          en: 'The hashtag feed appears strongly supportive of the campus update while offline talk sounds cautious, prompting a testable question:',
        },
        exampleBox: {
          ar: '«هل يعكس زخم الوسم تأييداً فعلياً بين الطلبة، أم أنه وهم أغلبية ناتج عن تمركز النشر لدى حسابات مؤثرة محدودة؟»',
          en: '"Does the hashtag momentum reflect broad student support, or a Majority Illusion created by posting concentration among a few central accounts?"',
        },
      },
      {
        stepNumber: '02',
        shortLabel: {
          ar: '02 · الفرضيات',
          en: '02 · Hypotheses',
        },
        title: {
          ar: 'الفرضيات الإجرائية القابلة للاختبار',
          en: 'Testable Operational Hypotheses',
        },
        content: {
          ar: 'يربط الباحث الإطار النظري بمتغيرين قابلين للاختبار الإحصائي داخل عينة الوسم:',
          en: 'The researcher translates theory into two falsifiable empirical hypotheses:',
        },
        exampleBox: {
          ar: 'H1: تستحوذ الحسابات المركزية على حصة الظهور الأعلى مقارنةً بالحسابات العادية. H2: تتجاوز نسبة التأييد في واجهة الوسم (Top) نسبتها في العينة العشوائية العادية.',
          en: 'H1: Central accounts capture disproportionately higher visibility than ordinary accounts. H2: Apparent support in Top feeds exceeds organic baseline support.',
        },
        referenceIds: ['lerman-2016', 'katz-lazarsfeld-1955'],
      },
      {
        stepNumber: '03',
        shortLabel: {
          ar: '03 · العينة',
          en: '03 · Sample',
        },
        title: {
          ar: 'مجتمع البحث، العينة، وأداة الجمع',
          en: 'Population, Sampling & Data Collection',
        },
        content: {
          ar: 'يجمع الباحث طبقتين للمقارنة خلال 7 أيام متصلة عبر استمارة تحليل مضمون محكّمة:',
          en: 'Over a 7-day window, the researcher codes two comparable sample layers via a standardized content-analysis sheet:',
        },
        exampleBox: {
          ar: 'طبقة أ (واجهة الظهور — Top): أعلى 100 منشور تفاعلاً. طبقة ب (القاعدة العادية): عينة عشوائية من 150 منشوراً لحسابات عادية (< 1k متابع).',
          en: 'Layer A (Top Feed): Top 100 most visible posts. Layer B (Organic Baseline): Random sample of 150 posts from ordinary accounts (< 1k followers).',
        },
      },
      {
        stepNumber: '04',
        shortLabel: {
          ar: '04 · التحليل',
          en: '04 · Analysis',
        },
        title: {
          ar: 'مقارنة الظهور بالقاعدة العادية',
          en: 'Comparing Feed Visibility vs. Organic Baseline',
        },
        content: {
          ar: 'بعد ترميز المواقف (مؤيد / معارض / محايد) وحساب الثبات، تكشف المقارنة فجوة حادة بين الواجهة والقاعدة:',
          en: 'After stance coding and inter-coder reliability checks, comparing both layers reveals a sharp gap between visibility and baseline prevalence:',
        },
        exampleBox: {
          ar: 'كانت 71% من منشورات الطبقة أ مؤيدة، مقابل 18% فقط في الطبقة ب، أي بفجوة قدرها 53 نقطة مئوية، مع موجات إعادة نشر متزامنة في أول 20 دقيقة.',
          en: '71% of Layer A posts were supportive, against only 18% in Layer B: a gap of 53 percentage points, alongside synchronized repost bursts in the first 20 minutes.',
        },
        referenceIds: ['keller-2020'],
      },
      {
        stepNumber: '05',
        shortLabel: {
          ar: '05 · النتيجة',
          en: '05 · Findings',
        },
        title: {
          ar: 'صياغة النتائج وحدود الاستنتاج',
          en: 'Writing & Bounding Applied Findings',
        },
        content: {
          ar: 'تُربط الفجوة الكمية بالنظرية الاتصالية مع تحديد سقف التفسير البنيوي بوضوح:',
          en: 'The quantified gap is linked back to communication theory while clearly stating structural inference boundaries:',
        },
        exampleBox: {
          ar: '«تتسق فجوة الـ 53 نقطة مئوية بين الظهور الرائج (71%) والقاعدة العادية (18%) مع وهم الأغلبية، وقد تهيّئ مناخاً يفعّل لولب الصمت؛ غير أن إثبات الصمت الفعلي يتطلب استبياناً ميدانياً.»',
          en: '"The 53-point gap between prominent feed visibility (71%) and baseline support (18%) is consistent with a Majority Illusion that could feed a Spiral of Silence; verifying actual silence requires a field survey."',
        },
        referenceIds: ['lerman-2016', 'noelle-neumann-1974'],
      },
    ],
    chart: {
      stepNumber: '04',
      visible: {
        label: { ar: 'التأييد في المنشورات المتصدّرة', en: 'Support in top-ranked posts' },
        pct: 71,
      },
      baseline: {
        label: { ar: 'التأييد في العينة العادية', en: 'Support in the ordinary baseline' },
        pct: 18,
      },
      gapLabel: { ar: 'فجوة الإدراك', en: 'Perception gap' },
    },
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
        ar: 'استبدلتُ تكرار التعريف النظري بصيغة الماضي بأرقام ونسب مستخرجة من عينتي.',
        en: 'I replaced past-tense theoretical summaries with quantified figures from my dataset.',
      },
      explanation: {
        ar: 'بيانات من عينتك لا إعادة شرح للنظرية.',
        en: 'Sample counts and ratios, not literature restatements.',
      },
    },
    {
      id: 'chk-operational-threshold',
      criterion: {
        ar: 'عرّفتُ «قادة الرأي / الحسابات المركزية» بعتبة رقمية واضحة وقابلة للتحقق.',
        en: 'I defined "opinion leaders / central accounts" with a clear numeric threshold.',
      },
      explanation: {
        ar: 'مثلاً: أعلى 10% من الحسابات متابعةً في العينة.',
        en: 'For example: top 10% by follower count or degree.',
      },
    },
    {
      id: 'chk-baseline-comparison',
      criterion: {
        ar: 'قارنتُ بين طبقة الظهور الأعلى (Top) وعينة عشوائية من القاعدة العادية.',
        en: 'I compared top-ranked feeds against a random organic baseline sample.',
      },
      explanation: {
        ar: 'المقارنة بين الطبقتين هي ما يكشف فجوة الإدراك.',
        en: 'Comparing both layers is what exposes the perception gap.',
      },
    },
    {
      id: 'chk-distinction-scope',
      criterion: {
        ar: 'ميّزتُ بين «تضخيم الظهور البنيوي» وبين «الاقتناع النفسي الفعلي» في النتائج.',
        en: 'I distinguished structural visibility skew from psychological persuasion in conclusions.',
      },
      explanation: {
        ar: 'تحليل الشبكة يقيس التعرّض، بينما يقيس الاستبيان القناعة.',
        en: 'Network metrics track exposure; surveys measure attitude.',
      },
    },
    {
      id: 'chk-citation-tieback',
      criterion: {
        ar: 'ربطتُ كل مؤشر كمي في المناقشة بمرجعه العلمي الأصلي وبحدود الدراسة.',
        en: 'I tied every empirical indicator back to its primary citation and scope limits.',
      },
      explanation: {
        ar: 'إحصاء وصفي دقيق + توثيق مرجعي + تعميم منضبط.',
        en: 'Accurate metrics + scholarly attribution + bounded claims.',
      },
    },
  ],  worksheet: {
    fields: [
      { id: 'topic', label: { ar: 'القضية أو الوسم', en: 'Issue or hashtag' }, placeholder: { ar: 'وسم حول قرار جامعي', en: 'a hashtag about a university decision' } },
      { id: 'platform', label: { ar: 'المنصة', en: 'Platform' }, placeholder: { ar: 'منصة X', en: 'X' } },
      { id: 'period', label: { ar: 'الفترة الزمنية', en: 'Time window' }, placeholder: { ar: '7 أيام متصلة', en: '7 consecutive days' } },
      { id: 'top', label: { ar: 'طبقة الظهور', en: 'Visibility layer' }, placeholder: { ar: 'أعلى 100 منشور تفاعلاً', en: 'the 100 most-engaged posts' } },
      { id: 'base', label: { ar: 'طبقة القاعدة', en: 'Baseline layer' }, placeholder: { ar: '150 منشوراً عشوائياً لحسابات عادية', en: '150 random posts from ordinary accounts' } },
    ],
    template: {
      ar: 'تبحث هذه الدراسة ما إذا كان الرأي الظاهر في {topic} على {platform} يعكس توزّعه بين الحسابات العادية. تُجمع خلال {period} طبقتان: طبقة ظهور ({top})، وطبقة قاعدة ({base}). ويرمّز مرمّزان مستقلان موقف كل منشور (مؤيد / معارض / محايد) مع الإبلاغ عن معامل الثبات. وتُعرَّف فجوة مناخ الرأي إجرائياً بأنها الفرق بالنقاط المئوية بين حصة الموقف في الطبقتين. وتقيس الدراسة الظهور، ولا تستنتج منه اقتناعاً أو صمتاً.',
      en: 'This study asks whether the opinion visible in {topic} on {platform} reflects its distribution among ordinary accounts. Two layers are collected over {period}: a visibility layer ({top}) and a baseline layer ({base}). Two independent coders classify each post’s stance (for / against / neutral), with reliability reported. The opinion-climate gap is operationalised as the percentage-point difference between a stance’s share in the two layers. The study measures visibility and does not infer persuasion or silence from it.',
    },
  },
};
