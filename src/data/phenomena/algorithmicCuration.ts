import type { Language } from '../../types/platform';
import type { PhenomenonAppliedGuide } from '../../types/phenomenon';
import { buildTheory } from './buildTheory';
import type { PhenomenonTheoryContent } from './majorityIllusion';

export const CURATION_THEORY: Record<Language, PhenomenonTheoryContent> = {
  ar: buildTheory('algorithmic-curation', 'ar', {
    subtitle:
      'من محرر الأخبار الذي يختار ما يُنشر إلى الخوارزمية التي ترتّب ما يُرى: كيف يصبح الترتيب شكلاً من أشكال السلطة الاتصالية؟',
    minutes: 7,
    sections: [
      {
        id: 'concept',
        shortLabel: 'المفهوم الاتصالي',
        title: 'الترتيب قرار تحريري',
        paragraphs: [
          'يُقصد بـ**الانتقاء الخوارزمي** {{(Algorithmic Curation)}} قيام المنصة آلياً باختيار المحتوى وترتيبه لكل مستخدم. لا تحذف الخوارزمية غالباً ما لا تعرضه؛ يكفي أن تضعه في موضع لا يصل إليه أحد. ولهذا يحلل تارلتون غيليسبي الخوارزميات بوصفها منطقاً يقرّر **ما هو ذو صلة**، لا أداة تقنية محايدة [[gillespie-2014]].',
          'السؤال الاتصالي إذن ليس «كيف تعمل الخوارزمية؟» بل «أي صورة للمجتمع تنتجها؟». فقد يرى شخصان المجتمع نفسه، والمنشورات نفسها، ويخرجان بانطباعين متعارضين لأن معيار الترتيب مختلف.',
        ],
        pullQuote: 'لا تكذب عليك الخلاصة حين ترتّب منشورات حقيقية؛ لكنها تختار أي الحقائق تصل أولاً.',
      },
      {
        id: 'roots',
        shortLabel: 'الجذور النظرية',
        title: 'من البوّاب البشري إلى التدفقات المنتقاة',
        paragraphs: ['ليست الفكرة جديدة على دراسات الإعلام؛ الجديد هو من يمارس الانتقاء وبأي معيار.'],
        subsections: [
          {
            title: 'أولاً: حراسة البوابة',
            paragraphs: ['في 1950 درس ديفيد مانينغ وايت ما نشره محرر برقيات واحد وما رفضه خلال سبعة أيام، مع أسبابه المكتوبة [[white-1950]]. كشفت الدراسة أن الأخبار تمر عبر **بوّاب** {{(Gatekeeper)}} له معايير وميول. واليوم يمر جزء كبير من المحتوى عبر بوّاب لا يكتب أسبابه.'],
          },
          {
            title: 'ثانياً: ترتيب الأولويات',
            paragraphs: ['وجد ماكومبس وشو توافقاً قوياً بين القضايا التي أبرزتها وسائل الإعلام والقضايا التي عدّها الناخبون مهمة [[mccombs-shaw-1972]]. فالإعلام يؤثر في **ما نفكر فيه** عبر الإبراز والتكرار. وحين يصبح الإبراز آلياً ومخصصاً لكل فرد، يصبح السؤال: من يضع الأجندة، وهل بقيت أجندة مشتركة؟'],
          },
          {
            title: 'ثالثاً: التدفقات المنتقاة',
            paragraphs: ['يحذّر إطار **التدفقات المنتقاة** {{(Curated Flows)}} من اختزال كل شيء في الخوارزمية: يتشكل تعرّضك أيضاً من الصحفيين والأصدقاء والمعلنين، ومن اختياراتك أنت [[thorson-wells-2016]].'],
          },
        ],
      },
      {
        id: 'mechanism',
        shortLabel: 'منطق التفاعل',
        title: 'ما الذي يكافئه الترتيب؟',
        paragraphs: [
          'تعتمد خلاصات كثيرة على توقّع **التفاعل**: النقر والتعليق والمشاركة. والمشكلة أن التفاعل لا يتوزع بعدالة بين النبرات؛ فقد اقترنت اللغة الأخلاقية الانفعالية بانتشار أوسع للرسائل السياسية [[brady-2017]].',
          'وحين قارن باحثون خلاصة تويتر القائمة على التفاعل بخلاصة زمنية، وجدوا أنها تضخّم المحتوى المشحون انفعالياً والمعادي للجماعة الأخرى، مع أن المستخدمين لم يفضّلوا المنشورات السياسية التي اختارتها [[milli-2025]]. وفي تجربة واسعة شملت سبع دول، تلقّى اليمين السياسي السائد تضخيماً أعلى من اليسار السائد في ست منها [[huszar-2022]].',
        ],
      },
      {
        id: 'evidence',
        shortLabel: 'الجدل والحدود',
        title: 'هل نعيش حقاً في فقاعات؟',
        paragraphs: [
          'انتشرت استعارة **فقاعة الترشيح** {{(Filter Bubble)}} مع كتاب إيلي باريزر [[pariser-2011]]، وهي أطروحة نقدية مؤثرة أكثر منها نتيجة تجريبية. وحين قيس الأمر على فيسبوك، تبيّن أن الخوارزمية قلّلت المحتوى المخالف فعلاً، لكن اختيارات المستخدمين أنفسهم كان لها أثر أكبر [[bakshy-2015]].',
          'والأهم لطالب الإعلام: عندما استُبدلت الخلاصة الخوارزمية بأخرى زمنية لدى عينة من المستخدمين الموافقين خلال انتخابات 2020 الأمريكية، تغيّر ما رأوه بوضوح، لكن الاستقطاب والمواقف السياسية لم تتغير تغيراً ذا دلالة خلال ثلاثة أشهر [[guess-2023]].',
        ],
        callout: {
          title: 'تمييز منهجي: التعرّض ليس التأثير',
          body: 'إثبات أن الخوارزمية غيّرت **ما ظهر** لا يثبت أنها غيّرت **ما يعتقده الناس**. الأول يُقاس بتدقيق الخلاصات، والثاني يحتاج إلى قياس للمواقف قبل التعرّض وبعده. اختر ادعاءك بحسب أداتك.',
        },
      },
      {
        id: 'bridge',
        shortLabel: 'جسر إلى المختبر',
        title: 'جسر المفاهيم: خلاصتان من منبع واحد',
        paragraphs: ['يولّد المختبر مجتمعاً من 400 شخص يناقشون مقترحاً جامعياً. تُعرض منشوراتهم في خلاصتين: زمنية، ومرتّبة بالتفاعل. نفترض أن المعارضين أكثر ميلاً إلى النبرة الحادة، ويمكنك تغيير هذا الافتراض. هذا نموذج مبسّط، وليس نسخة من خوارزمية أي منصة حقيقية.'],
      },
    ],
    bridgeRows: [
      { id: 'gate', communicationTerm: 'حراسة البوابة', communicationSubterm: 'Gatekeeping', communicationExplanation: 'من يقرر ما يمر إلى الجمهور، وبأي معيار.', labRepresentation: 'وزن التفاعل في الترتيب مقابل الحداثة', labTechnicalTerm: 'Ranking weight' },
      { id: 'salience', communicationTerm: 'الإبراز', communicationSubterm: 'Salience', communicationExplanation: 'جعل قضية أو موقف أكثر حضوراً من غيره.', labRepresentation: 'عدد المنشورات في نافذة القارئ', labTechnicalTerm: 'Window size' },
      { id: 'arousal', communicationTerm: 'اللغة الأخلاقية الانفعالية', communicationSubterm: 'Moral-Emotional Language', communicationExplanation: 'نبرة تثير الغضب أو الاستنكار وتدعو إلى التفاعل.', labRepresentation: 'كم مرة يزيد احتمال التفاعل مع المنشور الحاد', labTechnicalTerm: 'Pull of heated tone' },
      { id: 'amplification', communicationTerm: 'التضخيم الخوارزمي', communicationSubterm: 'Algorithmic Amplification', communicationExplanation: 'وصول يفوق ما كان سيحدث في خلاصة محايدة.', labRepresentation: 'الفرق بين الخلاصتين في حصة المعارضين', labTechnicalTerm: 'Ranked − chronological' },
      { id: 'perceived', communicationTerm: 'مناخ الرأي المُدرَك', communicationSubterm: 'Perceived Opinion Climate', communicationExplanation: 'ما يستنتجه القارئ عن المجتمع من نافذته.', labRepresentation: 'تخمينك بعد تصفح الخلاصة المرتّبة', labTechnicalTerm: 'Your estimate' },
    ],
    nextTitle: 'تصفّح أولاً، ثم اكتشف من رتّب',
    nextDescription: 'اقرأ خلاصة قصيرة، وخمّن رأي المجتمع، ثم شاهد الخلاصة الأخرى للمنشورات نفسها.',
  }),
  en: buildTheory('algorithmic-curation', 'en', {
    subtitle:
      'From the news editor who chose what was published to the algorithm that arranges what is seen: how does sorting become a form of communicative power?',
    minutes: 7,
    sections: [
      {
        id: 'concept',
        shortLabel: 'Communicative Concept',
        title: 'Ranking Is an Editorial Decision',
        paragraphs: [
          '**Algorithmic curation** is the automated selection and ordering of content for each user by a platform. The algorithm usually does not delete what it does not show; placing it where nobody reaches is enough. That is why Tarleton Gillespie analyses algorithms as a logic that decides **what is relevant**, not as a neutral technical tool [[gillespie-2014]].',
          'So the communication question is not “how does the algorithm work?” but “what picture of society does it produce?”. Two people can look at the same society and the same posts and leave with opposite impressions because the sorting criterion differed.',
        ],
        pullQuote: 'A feed does not lie when it ranks real posts; it chooses which truths arrive first.',
      },
      {
        id: 'roots',
        shortLabel: 'Theoretical Roots',
        title: 'From the Human Gatekeeper to Curated Flows',
        paragraphs: ['The idea is not new to media studies. What is new is who does the selecting, and by what criterion.'],
        subsections: [
          {
            title: '1. Gatekeeping',
            paragraphs: ['In 1950 David Manning White studied what one wire editor used and rejected over seven days, along with his written reasons [[white-1950]]. News, it showed, passes through a **gatekeeper** with standards and leanings. Today much content passes a gatekeeper that writes down no reasons.'],
          },
          {
            title: '2. Agenda-setting',
            paragraphs: ['McCombs and Shaw found a strong correspondence between the issues media emphasised and those voters considered important [[mccombs-shaw-1972]]. Media shape **what we think about** through emphasis and repetition. When emphasis becomes automated and personal, who sets the agenda, and is there still a shared one?'],
          },
          {
            title: '3. Curated flows',
            paragraphs: ['The **curated flows** framework warns against reducing everything to the algorithm: your exposure is also shaped by journalists, friends and advertisers, and by your own choices [[thorson-wells-2016]].'],
          },
        ],
      },
      {
        id: 'mechanism',
        shortLabel: 'Engagement Logic',
        title: 'What Does Ranking Reward?',
        paragraphs: [
          'Many feeds rely on predicted **engagement**: clicks, comments, shares. The trouble is that engagement is not spread evenly across tones. Moral-emotional language has been associated with wider diffusion of political messages [[brady-2017]].',
          'When researchers compared Twitter’s engagement-ranked feed with a chronological one, they found it amplified emotionally charged, out-group hostile content, even though users did not prefer the political posts it selected [[milli-2025]]. In a large experiment covering seven countries, the mainstream political right received higher amplification than the mainstream left in six of them [[huszar-2022]].',
        ],
      },
      {
        id: 'evidence',
        shortLabel: 'Debate & Limits',
        title: 'Do We Really Live in Bubbles?',
        paragraphs: [
          'The **filter bubble** metaphor spread with Eli Pariser’s book [[pariser-2011]], an influential critical argument more than an empirical finding. When it was measured on Facebook, the algorithm did reduce cross-cutting content, but users’ own choices mattered more [[bakshy-2015]].',
          'Most important for a media student: when consenting users had their algorithmic feed replaced by a chronological one during the 2020 US election, what they saw changed clearly, but polarization and political attitudes did not change significantly over three months [[guess-2023]].',
        ],
        callout: {
          title: 'Methodological distinction: exposure is not effect',
          body: 'Showing that the algorithm changed **what appeared** does not show that it changed **what people believe**. The first is measured by auditing feeds; the second needs attitudes measured before and after exposure. Choose the claim your instrument can carry.',
        },
      },
      {
        id: 'bridge',
        shortLabel: 'Bridge to the Lab',
        title: 'Concept Bridge: Two Feeds, One Source',
        paragraphs: ['The lab generates a community of 400 people discussing a campus proposal. Their posts appear in two feeds: chronological and engagement-ranked. We assume opponents are more inclined to a heated tone, and you can change that assumption. This is a simplified model, not a copy of any real platform’s algorithm.'],
      },
    ],
    bridgeRows: [
      { id: 'gate', communicationTerm: 'Gatekeeping', communicationExplanation: 'Who decides what passes to the audience, and by what criterion.', labRepresentation: 'Weight of engagement versus recency in the ranking', labTechnicalTerm: 'Ranking weight' },
      { id: 'salience', communicationTerm: 'Salience', communicationExplanation: 'Making one issue or stance more present than others.', labRepresentation: 'Number of posts in the reader’s window', labTechnicalTerm: 'Window size' },
      { id: 'arousal', communicationTerm: 'Moral-emotional language', communicationExplanation: 'A tone that provokes anger or outrage and invites reaction.', labRepresentation: 'How many times likelier a heated post is to be engaged with', labTechnicalTerm: 'Pull of heated tone' },
      { id: 'amplification', communicationTerm: 'Algorithmic amplification', communicationExplanation: 'Reach beyond what a neutral feed would have given.', labRepresentation: 'Difference between the two feeds in opponents’ share', labTechnicalTerm: 'Ranked − chronological' },
      { id: 'perceived', communicationTerm: 'Perceived opinion climate', communicationExplanation: 'What readers conclude about society from their window.', labRepresentation: 'Your guess after scrolling the ranked feed', labTechnicalTerm: 'Your estimate' },
    ],
    nextTitle: 'Scroll first, then find out who did the sorting',
    nextDescription: 'Read a short feed, guess what the community thinks, then see the other feed made from the same posts.',
  }),
};

export const CURATION_APPLIED: PhenomenonAppliedGuide = {
  subtitle: {
    ar: 'دقّق خلاصةً حقيقية بأدوات يملكها كل طالب: لقطتان متزامنتان، واستمارة ترميز، ومقارنة صريحة.',
    en: 'Audit a real feed with tools every student has: two simultaneous captures, a coding sheet, and an explicit comparison.',
  },
  problemFraming: {
    ar: 'لا يمكنك رؤية الخوارزمية، لكن يمكنك رؤية مخرجاتها. قارن دائماً الخلاصة المرتّبة بخلاصة مرجعية من المصدر نفسه، وإلا فأنت تصف المحتوى لا الانتقاء.',
    en: 'You cannot see the algorithm, but you can see its output. Always compare the ranked feed with a baseline from the same source; otherwise you are describing content, not curation.',
  },
  contrasts: [
    {
      id: 'curation-baseline',
      stage: { ar: '01 · إثبات التضخيم', en: '01 · Demonstrating Amplification' },
      shortLabel: { ar: '01 · التضخيم', en: '01 · Amplification' },
      flawedTheoreticalDraft: { ar: '«تنشر الخوارزمية المحتوى الغاضب لأن معظم ما ظهر لنا كان غاضباً.»', en: '“The algorithm spreads angry content, because most of what we were shown was angry.”' },
      flawedReason: { ar: 'ربما كان معظم ما نُشر غاضباً أصلاً؛ لا مرجع هنا للمقارنة.', en: 'Perhaps most of what was published was angry anyway; there is no baseline here.' },
      soundAppliedDraft: { ar: '«شكّلت المنشورات حادة النبرة 46% من أول 50 منشوراً في الخلاصة المقترحة، مقابل 22% في الخلاصة الزمنية للحسابات نفسها في الساعة نفسها.»', en: '“Heated posts made up 46% of the first 50 posts in the recommended feed, against 22% in the chronological feed of the same accounts in the same hour.”' },
      appliedReason: { ar: 'يعرّف التضخيم بوصفه فرقاً عن خلاصة مرجعية، لا بوصفه حضوراً مطلقاً.', en: 'Defines amplification as a difference from a baseline feed, not as raw presence.' },
      proofChips: [{ ar: 'خلاصة مرجعية', en: 'Baseline feed' }, { ar: 'لقطتان متزامنتان', en: 'Simultaneous captures' }],
    },
    {
      id: 'curation-coding',
      stage: { ar: '02 · ترميز النبرة', en: '02 · Coding Tone' },
      shortLabel: { ar: '02 · الترميز', en: '02 · Coding' },
      flawedTheoreticalDraft: { ar: '«كانت التعليقات سلبية ومستفزة بشكل واضح.»', en: '“The comments were clearly negative and provocative.”' },
      flawedReason: { ar: 'انطباع الباحث وحده؛ لا تعريف للنبرة ولا ثبات بين المرمّزين.', en: 'One researcher’s impression; no definition of tone and no agreement between coders.' },
      soundAppliedDraft: { ar: '«رُمّز المنشور «حاداً» إذا احتوى على اتهام أخلاقي أو سخرية من جماعة؛ واتفق مرمّزان مستقلان على 20% من العينة (α = .81).»', en: '“A post was coded ‘heated’ if it contained a moral accusation or ridicule of a group; two independent coders agreed on 20% of the sample (α = .81).”' },
      appliedReason: { ar: 'يقدّم قاعدة ترميز قابلة للتكرار، ومعامل ثبات منشوراً.', en: 'Gives a coding rule others can repeat, and a reported reliability coefficient.' },
      proofChips: [{ ar: 'قاعدة ترميز صريحة', en: 'Explicit coding rule' }, { ar: 'ثبات بين مرمّزَين', en: 'Inter-coder reliability' }],
    },
    {
      id: 'curation-effect',
      stage: { ar: '03 · من التعرّض إلى التأثير', en: '03 · From Exposure to Effect' },
      shortLabel: { ar: '03 · التأثير', en: '03 · Effect' },
      flawedTheoreticalDraft: { ar: '«أدت الخوارزمية إلى استقطاب المستخدمين كما تؤكد نظرية فقاعة الترشيح.»', en: '“The algorithm polarised users, as the filter-bubble theory confirms.”' },
      flawedReason: { ar: 'لم تُقَس مواقف أي مستخدم، والأدلة التجريبية على هذا الأثر مختلطة.', en: 'No user’s attitudes were measured, and experimental evidence for this effect is mixed.' },
      soundAppliedDraft: { ar: '«تُظهر النتائج اختلافاً في التعرّض بين الخلاصتين؛ ولا تسمح بيانات المضمون بالحكم على تغيّر المواقف، وهو ما لم تجده تجربة ميدانية كبرى خلال ثلاثة أشهر.»', en: '“The results show a difference in exposure between the feeds; content data cannot speak to attitude change, which a major field experiment did not find over three months.”' },
      appliedReason: { ar: 'يقف عند ما تقيسه الأداة، ويستشهد بدليل قد يخالف توقعه.', en: 'Stops at what the instrument measures and cites evidence that may contradict the expectation.' },
      proofChips: [{ ar: 'ادعاء بحجم الأداة', en: 'Claim matches instrument' }, { ar: 'دليل مضاد مذكور', en: 'Counter-evidence cited' }],
    },
  ],
  operationalizationMatrix: [
    {
      id: 'op-amplification', shortLabel: { ar: 'التضخيم', en: 'Amplification' },
      concept: { ar: 'التضخيم الخوارزمي (Algorithmic Amplification)', en: 'Algorithmic Amplification' },
      operationalDefinition: { ar: 'الفرق بين حصة فئة من المحتوى في الخلاصة المرتّبة وحصتها في الخلاصة الزمنية.', en: 'The difference between a category’s share in the ranked feed and its share in the chronological feed.' },
      measurableIndicators: { ar: 'فرق بالنقاط المئوية، أو نسبة (المرتّبة ÷ الزمنية)', en: 'Percentage-point difference, or a ratio (ranked ÷ chronological)' },
      collectionMethod: { ar: 'لقطتان متزامنتان من الحساب البحثي نفسه، تتكرران في أوقات مختلفة', en: 'Two simultaneous captures from the same research account, repeated at different times' },
      referenceIds: ['huszar-2022', 'milli-2025'],
    },
    {
      id: 'op-tone', shortLabel: { ar: 'حدة النبرة', en: 'Heated Tone' },
      concept: { ar: 'اللغة الأخلاقية الانفعالية (Moral-Emotional Language)', en: 'Moral-Emotional Language' },
      operationalDefinition: { ar: 'احتواء المنشور على حكم أخلاقي مقترن بانفعال: اتهام، أو استنكار، أو سخرية من جماعة.', en: 'A post containing moral judgement joined to emotion: accusation, outrage, or ridicule of a group.' },
      measurableIndicators: { ar: 'ترميز ثنائي (حاد / غير حاد) مع أمثلة حدّية في دليل الترميز', en: 'Binary code (heated / not), with borderline examples in the codebook' },
      collectionMethod: { ar: 'تحليل مضمون بمرمّزَين مستقلين ومعامل ثبات', en: 'Content analysis by two independent coders with a reliability coefficient' },
      referenceIds: ['brady-2017'],
    },
    {
      id: 'op-gate', shortLabel: { ar: 'معيار الانتقاء', en: 'Selection Criterion' },
      concept: { ar: 'معيار البوّاب الخوارزمي (Gatekeeping Criterion)', en: 'Gatekeeping Criterion' },
      operationalDefinition: { ar: 'الخصائص التي تميّز المنشورات المعروضة عن المتاحة التي لم تُعرض.', en: 'The features that separate posts shown from available posts not shown.' },
      measurableIndicators: { ar: 'مقارنة العمر والتفاعل والنبرة بين المعروض وغير المعروض', en: 'Compare age, engagement and tone between shown and unshown posts' },
      collectionMethod: { ar: 'جرد كل منشورات الحسابات المتابَعة، ثم وسم ما ظهر منها', en: 'Inventory all posts from followed accounts, then mark those that appeared' },
      referenceIds: ['white-1950', 'gillespie-2014'],
    },
    {
      id: 'op-choice', shortLabel: { ar: 'اختيار المستخدم', en: 'User Choice' },
      concept: { ar: 'الانتقاء الذاتي (Self-Curation)', en: 'Self-Curation' },
      operationalDefinition: { ar: 'ما يساهم به المستخدم في تشكيل خلاصته: المتابعة، والكتم، والنقر.', en: 'The user’s own part in shaping the feed: following, muting, clicking.' },
      measurableIndicators: { ar: 'تنوّع الحسابات المتابَعة، ونسبة النقر على المحتوى المخالف', en: 'Diversity of followed accounts, and click rate on cross-cutting content' },
      collectionMethod: { ar: 'يوميات استخدام لأسبوع مع مقابلة قصيرة', en: 'One-week usage diary with a short interview' },
      referenceIds: ['bakshy-2015', 'thorson-wells-2016'],
    },
  ],
  caseStudy: {
    title: { ar: 'دراسة حالة نموذجية: خلاصتان لنقاش بيئي واحد', en: 'Worked Case Study: Two Feeds of One Environmental Debate' },
    contextNote: { ar: 'مثال تعليمي: جميع الأرقام أدناه افتراضية، وضعت لتوضيح طريقة العرض لا بوصفها نتائج حقيقية.', en: 'Teaching example: every figure below is invented to show how to report results, not a real finding.' },
    steps: [
      {
        stepNumber: '01', shortLabel: { ar: '01 · الإشكالية', en: '01 · Problem' },
        title: { ar: 'سؤال عن الفرق بين خلاصتين', en: 'A Question About the Difference Between Two Feeds' },
        content: { ar: 'تتيح بعض المنصات تبويباً زمنياً بجانب التبويب المقترح. هذه الثنائية هي فرصتك المنهجية:', en: 'Some platforms offer a chronological tab beside the recommended one. That pair is your methodological opportunity:' },
        exampleBox: { ar: '«هل تختلف حصة المنشورات حادة النبرة حول منع البلاستيك بين التبويب المقترح والتبويب الزمني للحسابات نفسها؟»', en: '“Does the share of heated posts about a plastics ban differ between the recommended and chronological tabs for the same accounts?”' },
        referenceIds: ['gillespie-2014'],
      },
      {
        stepNumber: '02', shortLabel: { ar: '02 · الفرضيات', en: '02 · Hypotheses' },
        title: { ar: 'فرضيات عن المخرجات لا عن النوايا', en: 'Hypotheses About Output, Not Intentions' },
        content: { ar: 'لا يمكنك اختبار ما «تريده» المنصة. اختبر ما تعرضه:', en: 'You cannot test what the platform “wants”. Test what it shows:' },
        exampleBox: { ar: 'H1: حصة النبرة الحادة أعلى في التبويب المقترح. H2: المنشورات في التبويب المقترح أقدم وأكثر تفاعلاً.', en: 'H1: Heated tone has a higher share in the recommended tab. H2: Posts in the recommended tab are older and have more engagement.' },
        referenceIds: ['milli-2025', 'brady-2017'],
      },
      {
        stepNumber: '03', shortLabel: { ar: '03 · الجمع', en: '03 · Collection' },
        title: { ar: 'بروتوكول تدقيق قابل للتكرار', en: 'A Repeatable Audit Protocol' },
        content: { ar: 'أنشئ حساباً بحثياً يتابع 60 حساباً متنوعاً. التقط أول 50 منشوراً من كل تبويب، ثلاث مرات يومياً لمدة 7 أيام، بفارق لا يتجاوز دقيقتين بين التبويبين.', en: 'Set up a research account following 60 varied accounts. Capture the first 50 posts of each tab three times a day for 7 days, no more than two minutes apart.' },
        exampleBox: { ar: 'راجع شروط المنصة وأخلاقيات البحث، واحذف أسماء المستخدمين العاديين، ولا تتفاعل مع أي منشور كي لا تدرّب الخلاصة.', en: 'Check platform terms and research ethics, remove ordinary users’ names, and never interact with a post, so you do not train the feed.' },
      },
      {
        stepNumber: '04', shortLabel: { ar: '04 · التحليل', en: '04 · Analysis' },
        title: { ar: 'مقارنة الحصتين', en: 'Comparing the Two Shares' },
        content: { ar: 'بعد الترميز وحساب الثبات، قارن الحصتين، ثم افحص إن كان الفرق ثابتاً عبر الأيام:', en: 'After coding and reliability checks, compare the shares, then test whether the difference holds across days:' },
        exampleBox: { ar: 'بلغت حصة النبرة الحادة 46% في التبويب المقترح و22% في الزمني: تضخيم قدره 24 نقطة مئوية، ظهر في 6 أيام من 7.', en: 'Heated posts took 46% of the recommended tab and 22% of the chronological one: an amplification of 24 points, present on 6 of 7 days.' },
        referenceIds: ['huszar-2022'],
      },
      {
        stepNumber: '05', shortLabel: { ar: '05 · النتيجة', en: '05 · Findings' },
        title: { ar: 'نتيجة عن الظهور لا عن العقول', en: 'A Finding About Visibility, Not Minds' },
        content: { ar: 'اكتب ما رأيته، وما لا تستطيع رؤيته:', en: 'Write what you saw, and what you could not see:' },
        exampleBox: { ar: '«ضخّم التبويب المقترح النبرة الحادة مقارنةً بالخلاصة الزمنية لحساب بحثي واحد. ولا تكفي النتيجة لتعميمها على مستخدمين آخرين، ولا للقول إن المواقف تغيّرت.»', en: '“The recommended tab amplified heated tone relative to the chronological feed of one research account. The result cannot be generalised to other users, nor does it show that attitudes changed.”' },
        referenceIds: ['guess-2023'],
      },
    ],
    chart: {
      stepNumber: '04',
      visible: { label: { ar: 'النبرة الحادة في التبويب المقترح', en: 'Heated posts in the recommended tab' }, pct: 46 },
      baseline: { label: { ar: 'النبرة الحادة في التبويب الزمني', en: 'Heated posts in the chronological tab' }, pct: 22 },
      gapLabel: { ar: 'التضخيم', en: 'Amplification' },
    },
    labState: 'o30-h50-r60-a25-w10-s481',
  },
  checklist: [
    { id: 'cur-chk-baseline', criterion: { ar: 'قارنتُ الخلاصة المرتّبة بخلاصة مرجعية من الحسابات نفسها.', en: 'I compared the ranked feed with a baseline from the same accounts.' }, explanation: { ar: 'التضخيم فرق، لا حضور.', en: 'Amplification is a difference, not a presence.' } },
    { id: 'cur-chk-time', criterion: { ar: 'التقطتُ الخلاصتين في الوقت نفسه وكررتُ ذلك.', en: 'I captured both feeds at the same time, repeatedly.' }, explanation: { ar: 'تتغير الخلاصات كل دقيقة.', en: 'Feeds change by the minute.' } },
    { id: 'cur-chk-coder', criterion: { ar: 'عرّفتُ النبرة بقاعدة ترميز وحسبتُ الثبات بين مرمّزَين.', en: 'I defined tone with a coding rule and computed agreement between two coders.' }, explanation: { ar: 'الانطباع الفردي ليس قياساً.', en: 'One person’s impression is not a measurement.' } },
    { id: 'cur-chk-self', criterion: { ar: 'ذكرتُ دور المستخدم نفسه في تشكيل الخلاصة.', en: 'I acknowledged the user’s own role in shaping the feed.' }, explanation: { ar: 'المتابعة والنقر انتقاء أيضاً.', en: 'Following and clicking are curation too.' } },
    { id: 'cur-chk-exposure', criterion: { ar: 'فصلتُ بين نتائج التعرّض وأي حديث عن تغيّر المواقف.', en: 'I kept exposure findings apart from any talk of attitude change.' }, explanation: { ar: 'لكل ادعاء أداته.', en: 'Each claim needs its own instrument.' } },
  ],
  worksheet: {
    fields: [
      { id: 'topic', label: { ar: 'الموضوع', en: 'Topic' }, placeholder: { ar: 'منع البلاستيك أحادي الاستخدام', en: 'a ban on single-use plastics' } },
      { id: 'platform', label: { ar: 'المنصة', en: 'Platform' }, placeholder: { ar: 'منصة X', en: 'X' } },
      { id: 'category', label: { ar: 'فئة المحتوى المرصودة', en: 'Content category tracked' }, placeholder: { ar: 'المنشورات حادة النبرة', en: 'heated posts' } },
      { id: 'sample', label: { ar: 'حجم كل لقطة', en: 'Size of each capture' }, placeholder: { ar: 'أول 50 منشوراً', en: 'the first 50 posts' } },
      { id: 'period', label: { ar: 'الفترة والتكرار', en: 'Period and frequency' }, placeholder: { ar: 'ثلاث مرات يومياً لمدة 7 أيام', en: 'three times a day for 7 days' } },
    ],
    template: {
      ar: 'تدقق هذه الدراسة ما إذا كان الترتيب الخوارزمي على {platform} يضخّم {category} في النقاش حول {topic}. يلتقط حساب بحثي {sample} من الخلاصة المقترحة ومن الخلاصة الزمنية للحسابات المتابَعة نفسها، في الوقت نفسه، {period}. ويُعرَّف التضخيم إجرائياً بأنه الفرق بالنقاط المئوية بين حصة الفئة في الخلاصتين. ويرمّز المحتوى مرمّزان مستقلان مع الإبلاغ عن معامل الثبات. وتقيس الدراسة التعرّض لا تغيّر المواقف، ولا تُعمَّم على مستخدمين آخرين.',
      en: 'This study audits whether algorithmic ranking on {platform} amplifies {category} in the debate about {topic}. A research account captures {sample} from the recommended feed and from the chronological feed of the same followed accounts, simultaneously, {period}. Amplification is operationalised as the percentage-point difference between the category’s share in the two feeds. Two independent coders classify the content, with reliability reported. The study measures exposure, not attitude change, and does not generalise to other users.',
    },
  },
};
