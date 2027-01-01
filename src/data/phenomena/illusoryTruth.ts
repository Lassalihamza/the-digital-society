import type { Language } from '../../types/platform';
import type { PhenomenonAppliedGuide } from '../../types/phenomenon';
import { buildTheory } from './buildTheory';
import type { PhenomenonTheoryContent } from './majorityIllusion';

export const TRUTH_THEORY: Record<Language, PhenomenonTheoryContent> = {
  ar: buildTheory('illusory-truth', 'ar', {
    subtitle:
      'لماذا يبدو الادعاء المكرر أصدق من الادعاء الجديد، حتى حين يكون خاطئاً، وحتى حين نعرف الإجابة؟',
    minutes: 6,
    sections: [
      {
        id: 'concept',
        shortLabel: 'المفهوم الاتصالي',
        title: 'حين تُقرأ الألفة على أنها صدق',
        paragraphs: [
          'يشير **أثر الحقيقة الوهمية** {{(Illusory Truth Effect)}} إلى ميلنا إلى تقدير العبارة التي صادفناها من قبل على أنها أصدق من عبارة جديدة مماثلة لها. ظهر الأثر أول مرة في تجربة قيّم فيها المشاركون عبارات معلوماتية عبر جلسات متباعدة: ارتفع تقدير صدق العبارات المكررة، صحيحةً كانت أم خاطئة، بينما بقي تقدير غير المكررة على حاله [[hasher-1977]].',
          'من منظور الإعلام، هذه ليست قصة عن «جمهور ساذج». إنها قصة عن **بنية التعرّض**: من يملك القدرة على تكرار رسالة ما يملك جزءاً من قدرتها على الإقناع، قبل أن تُناقش حجتها أصلاً.',
        ],
        pullQuote:
          'لا يحتاج الادعاء المكرر إلى أن يقنعك؛ يكفيه أن يصبح مألوفاً.',
      },
      {
        id: 'roots',
        shortLabel: 'الآلية والجذور',
        title: 'لماذا يعمل التكرار؟',
        paragraphs: [
          'تراكمت الأدلة على الأثر في عشرات الدراسات، وأكّده تحليل بعدي شمل 51 منها [[dechene-2010]]. ويدور التفسير الأكثر قبولاً حول فكرة واحدة: السهولة.',
        ],
        subsections: [
          {
            title: 'أولاً: سلاسة المعالجة',
            paragraphs: [
              'نعالج ما ألفناه بسهولة أكبر، ونستخدم هذه السهولة علامةً على الصدق. ويمكن إحداث الأثر دون أي تكرار: فقد حُكم على العبارات المكتوبة بلون أسهل قراءةً بأنها صحيحة أكثر من غيرها [[reber-schwarz-1999]]. أي أن **سلاسة المعالجة** {{(Processing Fluency)}} هي المحرّك، والتكرار أشهر طرق إنتاجها.',
            ],
          },
          {
            title: 'ثانياً: المعرفة لا تحمي تلقائياً',
            paragraphs: [
              'قد نظن أن المتعلم محصّن. لكن التكرار رفع تقدير الصدق حتى لعبارات تناقض ما يعرفه المشاركون بالفعل [[fazio-2015]]. فالمعرفة المخزّنة لا تنفع إن لم نتوقف لاستدعائها.',
            ],
          },
          {
            title: 'ثالثاً: عائد متناقص',
            paragraphs: [
              'مع التكرار حتى 27 مرة، يواصل الصدق المُدرَك ارتفاعه، لكن بشكل لوغاريتمي: القفزة الأكبر تأتي مع اللقاء الثاني، ثم تصغر الزيادات [[hassan-barber-2021]]. والنتيجة العملية أن **المرة الثانية** هي اللحظة الحاسمة في حياة الشائعة.',
            ],
          },
        ],
      },
      {
        id: 'manifestations',
        shortLabel: 'التجلّيات الرقمية',
        title: 'من مختبر الذاكرة إلى الخلاصة اليومية',
        paragraphs: [
          'اختُبر الأثر على عناوين إخبارية زائفة عُرضت كما تظهر على فيسبوك. رفع تعرّض واحد دقتها المُدرَكة لاحقاً، إلا حين كان الادعاء غير معقول تماماً [[pennycook-2018]]. ويعني ذلك أن المنصة لا تحتاج إلى إقناعك بالخبر؛ يكفي أن تُريك إياه مرتين.',
          'وهنا يلتقي هذا الفصل بغيره: ترفع الخوارزمية معدل الظهور، فيرتفع التكرار، فتزداد الألفة. وقد يكون من يكرر الرسالة أقلية صغيرة عالية الظهور، كما رأينا في وهم الأغلبية.',
        ],
      },
      {
        id: 'evidence',
        shortLabel: 'الحدود والمقاومة',
        title: 'ما الذي يُضعف الأثر؟',
        paragraphs: [
          'الأثر حقيقي لكنه ليس قدراً. فقد تتبعته دراسة مسجّلة مسبقاً من الحكم الفوري إلى شهر كامل ووجدت أنه يتضاءل مع الزمن [[henderson-2021]]. كما أن سؤالاً بسيطاً في اللحظة الأولى، **«هل هذا دقيق؟»**، حدّ منه حين كان لدى القارئ معرفة يستند إليها [[brashier-2020]].',
        ],
        callout: {
          title: 'تمييز منهجي: «أصدق» لا تعني «صدّقه»',
          body: 'يقيس الأثر **فرقاً نسبياً** بين عبارات مكررة وجديدة. ارتفاع متوسط التقدير من 3.1 إلى 3.6 على مقياس من 6 نقاط يعني أن العبارة بدت أصدق قليلاً، ولا يعني أن الناس آمنوا بها أو سيتصرفون بناءً عليها.',
        },
      },
      {
        id: 'bridge',
        shortLabel: 'جسر إلى المختبر',
        title: 'جسر المفاهيم: أنت المشارك هذه المرة',
        paragraphs: [
          'في الجزء الأول من المختبر تعيش نسخة مصغّرة من التصميم الأصلي: تعرّض، ثم حكم، ثم مقارنة بين المكرر والجديد. وفي الجزء الثاني تجرّب نموذجاً لمئة قارئ. شكل منحنى النموذج مستند إلى الأدبيات، أما معاملاته فتوضيحية ولم تُقدَّر من بيانات.',
        ],
      },
    ],
    bridgeRows: [
      { id: 'exposure', communicationTerm: 'التعرّض السابق', communicationSubterm: 'Prior Exposure', communicationExplanation: 'مصادفة الرسالة قبل لحظة الحكم عليها.', labRepresentation: 'العبارات التي قرأتها في المرحلة الأولى', labTechnicalTerm: 'Repeated items' },
      { id: 'fluency', communicationTerm: 'سلاسة المعالجة', communicationSubterm: 'Processing Fluency', communicationExplanation: 'سهولة فهم الرسالة، وهي ما نخلطه بالصدق.', labRepresentation: 'مقدار الدفعة التي يضيفها التكرار إلى تقدير الصدق', labTechnicalTerm: 'Fluency boost' },
      { id: 'plausibility', communicationTerm: 'معقولية الادعاء', communicationSubterm: 'Plausibility', communicationExplanation: 'مدى قابلية الادعاء للتصديق عند أول لقاء.', labRepresentation: 'التقدير الأولي قبل أي تكرار', labTechnicalTerm: 'Baseline belief' },
      { id: 'check', communicationTerm: 'التركيز على الدقة', communicationSubterm: 'Accuracy Focus', communicationExplanation: 'عادة التوقف والسؤال: هل هذا صحيح؟', labRepresentation: 'نسبة القراء الذين يتحققون', labTechnicalTerm: 'Readers who check' },
      { id: 'delay', communicationTerm: 'الفاصل الزمني', communicationSubterm: 'Delay', communicationExplanation: 'المسافة بين آخر تعرّض ولحظة الحكم.', labRepresentation: 'عدد الأيام منذ آخر تكرار', labTechnicalTerm: 'Days since exposure' },
    ],
    nextTitle: 'شارك في التجربة بدل أن تقرأ عنها',
    nextDescription: 'دقيقتان من القراءة والحكم، ثم ترى نتيجتك الشخصية والإجابات الصحيحة مع شرحها.',
  }),
  en: buildTheory('illusory-truth', 'en', {
    subtitle:
      'Why does a repeated claim feel truer than a new one, even when it is false, and even when we know the answer?',
    minutes: 6,
    sections: [
      {
        id: 'concept',
        shortLabel: 'Communicative Concept',
        title: 'When Familiarity Is Read as Truth',
        paragraphs: [
          'The **Illusory Truth Effect** is our tendency to rate a statement we have met before as truer than a comparable new one. It first appeared in an experiment where participants rated trivia statements across spaced sessions: rated validity rose for the repeated ones, true or false, while ratings of the unrepeated ones stayed put [[hasher-1977]].',
          'From a media perspective this is not a story about a “gullible audience”. It is a story about the **structure of exposure**: whoever can repeat a message holds part of its persuasive power, before its argument is ever discussed.',
        ],
        pullQuote:
          'A repeated claim does not need to convince you; it only needs to become familiar.',
      },
      {
        id: 'roots',
        shortLabel: 'Mechanism & Roots',
        title: 'Why Does Repetition Work?',
        paragraphs: [
          'Evidence has accumulated over dozens of studies, and a meta-analysis of 51 of them confirmed the effect [[dechene-2010]]. The most widely accepted explanation turns on one idea: ease.',
        ],
        subsections: [
          {
            title: '1. Processing fluency',
            paragraphs: [
              'We process familiar things more easily, and use that ease as a sign of truth. The effect can be produced with no repetition at all: statements printed in an easier-to-read colour were judged true more often [[reber-schwarz-1999]]. **Processing fluency** is the engine, and repetition is the best-known way to produce it.',
            ],
          },
          {
            title: '2. Knowledge does not protect automatically',
            paragraphs: [
              'We might expect educated people to be immune. Yet repetition raised truth ratings even for statements that contradicted what participants already knew [[fazio-2015]]. Stored knowledge does not help unless we stop to consult it.',
            ],
          },
          {
            title: '3. Diminishing returns',
            paragraphs: [
              'With up to 27 repetitions, perceived truth keeps climbing, but logarithmically: the biggest jump comes at the second encounter, and later gains shrink [[hassan-barber-2021]]. In practice, **the second time** is the decisive moment in a rumour’s life.',
            ],
          },
        ],
      },
      {
        id: 'manifestations',
        shortLabel: 'Digital Manifestations',
        title: 'From the Memory Lab to the Daily Feed',
        paragraphs: [
          'The effect has been tested on fake headlines shown as they appear on Facebook. A single exposure raised their later perceived accuracy, except when the claim was wholly implausible [[pennycook-2018]]. A platform does not have to persuade you of a story; showing it to you twice may be enough.',
          'This is where the chapters meet: ranking increases visibility, visibility increases repetition, repetition increases familiarity. And those repeating the message may be a small, highly visible minority, as the Majority Illusion showed.',
        ],
      },
      {
        id: 'evidence',
        shortLabel: 'Limits & Resistance',
        title: 'What Weakens the Effect?',
        paragraphs: [
          'The effect is real but not destiny. A preregistered study followed it from immediate judgement to a full month and found that it shrinks over time [[henderson-2021]]. And one simple question at first contact, **“is this accurate?”**, curbed it when readers had relevant knowledge to draw on [[brashier-2020]].',
        ],
        callout: {
          title: 'Methodological distinction: “truer” is not “believed”',
          body: 'The effect measures a **relative difference** between repeated and new statements. A mean rating that moves from 3.1 to 3.6 on a six-point scale means the statement seemed a little truer. It does not mean people believed it or will act on it.',
        },
      },
      {
        id: 'bridge',
        shortLabel: 'Bridge to the Lab',
        title: 'Concept Bridge: This Time You Are the Participant',
        paragraphs: [
          'In the first part of the lab you live through a miniature of the original design: exposure, judgement, then a comparison of repeated and new. In the second you experiment with a model of one hundred readers. The shape of its curve follows the literature; its coefficients are illustrative and were not estimated from data.',
        ],
      },
    ],
    bridgeRows: [
      { id: 'exposure', communicationTerm: 'Prior exposure', communicationExplanation: 'Meeting the message before the moment of judgement.', labRepresentation: 'The statements you read in phase one', labTechnicalTerm: 'Repeated items' },
      { id: 'fluency', communicationTerm: 'Processing fluency', communicationExplanation: 'How easily a message is understood, which we mistake for truth.', labRepresentation: 'The lift repetition adds to a truth rating', labTechnicalTerm: 'Fluency boost' },
      { id: 'plausibility', communicationTerm: 'Plausibility', communicationExplanation: 'How believable a claim is on first contact.', labRepresentation: 'The starting rating before any repetition', labTechnicalTerm: 'Baseline belief' },
      { id: 'check', communicationTerm: 'Accuracy focus', communicationExplanation: 'The habit of stopping to ask: is this true?', labRepresentation: 'The share of readers who check', labTechnicalTerm: 'Readers who check' },
      { id: 'delay', communicationTerm: 'Delay', communicationExplanation: 'The distance between last exposure and judgement.', labRepresentation: 'Days since the last repetition', labTechnicalTerm: 'Days since exposure' },
    ],
    nextTitle: 'Take part instead of reading about it',
    nextDescription: 'Two minutes of reading and judging, then your personal result and the correct answers, explained.',
  }),
};

export const TRUTH_APPLIED: PhenomenonAppliedGuide = {
  subtitle: {
    ar: 'تعلّم بناء تجربة صغيرة ومضبوطة: عبارات متكافئة، وتوزيع متوازن، ومقارنة بين المكرر والجديد.',
    en: 'Learn to build a small controlled experiment: matched statements, balanced assignment, and a repeated-versus-new comparison.',
  },
  problemFraming: {
    ar: 'لا يكفي أن تثبت أن الناس صدّقوا شائعة متكررة؛ فربما صدّقوها لأنها معقولة. المفتاح هو المقارنة بعبارة مكافئة لم تتكرر.',
    en: 'It is not enough to show that people believed a repeated rumour; they may have believed it because it was plausible. The key is a comparison with an equivalent claim that was not repeated.',
  },
  contrasts: [
    {
      id: 'truth-control',
      stage: { ar: '01 · المقارنة الضابطة', en: '01 · The Control Comparison' },
      shortLabel: { ar: '01 · المقارنة', en: '01 · Control' },
      flawedTheoreticalDraft: { ar: '«صدّق 70% من المبحوثين الشائعة لأنها تكررت كثيراً على المنصات.»', en: '“70% of respondents believed the rumour because it was repeated so often on platforms.”' },
      flawedReason: { ar: 'لا توجد عبارة غير مكررة للمقارنة، فلا يمكن نسبة النتيجة إلى التكرار.', en: 'With no unrepeated statement to compare, the result cannot be attributed to repetition.' },
      soundAppliedDraft: { ar: '«بلغ متوسط الصدق المُدرَك للعناوين المكررة 3.62 من 6، مقابل 3.11 للعناوين الجديدة المتكافئة معها في المعقولية (فرق 0.51، ن = 96).»', en: '“Mean perceived truth was 3.62 out of 6 for repeated headlines and 3.11 for new headlines matched on plausibility (difference 0.51, n = 96).”' },
      appliedReason: { ar: 'يقارن بين مجموعتين متكافئتين لا يفرق بينهما إلا التكرار.', en: 'Compares two equivalent sets that differ only in repetition.' },
      proofChips: [{ ar: 'عبارات متكافئة', en: 'Matched statements' }, { ar: 'فرق متوسطات مذكور', en: 'Mean difference reported' }],
    },
    {
      id: 'truth-measure',
      stage: { ar: '02 · قياس الصدق المُدرَك', en: '02 · Measuring Perceived Truth' },
      shortLabel: { ar: '02 · القياس', en: '02 · Measure' },
      flawedTheoreticalDraft: { ar: '«سألنا المبحوثين: هل تؤثر فيكم الأخبار المتكررة؟ فأجاب 80% بنعم.»', en: '“We asked respondents: does repeated news influence you? 80% said yes.”' },
      flawedReason: { ar: 'يقيس اعتقاد الناس عن أنفسهم، لا الأثر الذي يحدث غالباً دون انتباههم.', en: 'Measures what people believe about themselves, not an effect that mostly goes unnoticed.' },
      soundAppliedDraft: { ar: '«قيّم المشاركون دقة 16 عنواناً على مقياس من 1 إلى 6، دون إخبارهم مسبقاً بأن بعضها سبق عرضه، ثم كُشف الهدف في نهاية الجلسة.»', en: '“Participants rated the accuracy of 16 headlines from 1 to 6 without being told that some had appeared before; the purpose was disclosed at the end of the session.”' },
      appliedReason: { ar: 'يقيس الحكم مباشرة، ويؤجل كشف الهدف، ويلتزم بالإفصاح الأخلاقي.', en: 'Measures the judgement itself, delays disclosure, and honours the ethical debrief.' },
      proofChips: [{ ar: 'قياس مباشر للحكم', en: 'Judgement measured directly' }, { ar: 'إفصاح ختامي', en: 'Debriefing included' }],
    },
    {
      id: 'truth-scope',
      stage: { ar: '03 · حجم الاستنتاج', en: '03 · Size of the Conclusion' },
      shortLabel: { ar: '03 · الاستنتاج', en: '03 · Conclusion' },
      flawedTheoreticalDraft: { ar: '«وهكذا يغسل التكرار عقول الجمهور ويجعله يؤمن بأي كذبة.»', en: '“Thus repetition brainwashes audiences into believing any lie.”' },
      flawedReason: { ar: 'يحوّل فرقاً صغيراً في التقدير إلى سيطرة كاملة، وهو ما لا تقوله الأدلة.', en: 'Turns a small rating difference into total control, which the evidence does not say.' },
      soundAppliedDraft: { ar: '«رفع التكرار تقدير الدقة بنحو نصف درجة، مع بقاء المتوسط قريباً من منتصف المقياس؛ أي أن المشاركين صاروا أقل شكاً في العناوين المكررة، لا مقتنعين بها.»', en: '“Repetition raised accuracy ratings by about half a point, with the mean still close to the midpoint: participants became less doubtful of repeated headlines, not convinced by them.”' },
      appliedReason: { ar: 'يقرأ الفرق نسبةً إلى المقياس، ويميّز بين «أصدق» و«صحيح».', en: 'Reads the difference against the scale and separates “truer” from “true”.' },
      proofChips: [{ ar: 'تفسير نسبةً إلى المقياس', en: 'Read against the scale' }, { ar: 'لا مبالغة', en: 'No overclaiming' }],
    },
  ],
  operationalizationMatrix: [
    {
      id: 'op-repetition',
      shortLabel: { ar: 'التكرار', en: 'Repetition' },
      concept: { ar: 'التعرّض المتكرر (Repeated Exposure)', en: 'Repeated Exposure' },
      operationalDefinition: { ar: 'عدد مرات عرض العبارة على المشارك قبل مرحلة الحكم.', en: 'How many times a statement is shown to the participant before the judgement phase.' },
      measurableIndicators: { ar: 'متغير مستقل بمستويين: 0 (جديدة) أو 1 (مكررة)', en: 'Independent variable with two levels: 0 (new) or 1 (repeated)' },
      collectionMethod: { ar: 'استمارة إلكترونية بنسختين يتبادل فيهما المكرر والجديد', en: 'Online form in two versions that swap repeated and new items' },
      referenceIds: ['hasher-1977', 'dechene-2010'],
    },
    {
      id: 'op-truth',
      shortLabel: { ar: 'الصدق المُدرَك', en: 'Perceived Truth' },
      concept: { ar: 'الصدق المُدرَك (Perceived Truth)', en: 'Perceived Truth' },
      operationalDefinition: { ar: 'الدرجة التي يمنحها المشارك لصحة العبارة، بصرف النظر عن صحتها الفعلية.', en: 'The rating a participant gives to a statement’s truth, whatever its actual status.' },
      measurableIndicators: { ar: 'متوسط الدرجة على مقياس زوجي من 1 إلى 6 لكل شرط', en: 'Mean score on an even 1–6 scale per condition' },
      collectionMethod: { ar: 'مقياس بلا نقطة وسطى لتجنب الإجابات المحايدة', en: 'A scale with no midpoint, to avoid neutral answers' },
      referenceIds: ['pennycook-2018'],
    },
    {
      id: 'op-plausibility',
      shortLabel: { ar: 'المعقولية', en: 'Plausibility' },
      concept: { ar: 'معقولية الادعاء (Plausibility)', en: 'Claim Plausibility' },
      operationalDefinition: { ar: 'متوسط تقدير عينة تجريبية مستقلة لصدق كل عبارة عند أول قراءة.', en: 'Mean truth rating from an independent pilot sample on first reading.' },
      measurableIndicators: { ar: 'استبعاد العبارات التي يقل متوسطها عن 2 أو يزيد عن 5', en: 'Exclude statements with a mean below 2 or above 5' },
      collectionMethod: { ar: 'اختبار قبلي على 20–30 مشاركاً لا يدخلون العينة الأساسية', en: 'Pilot with 20–30 people who are not in the main sample' },
      referenceIds: ['pennycook-2018', 'fazio-2015'],
    },
    {
      id: 'op-accuracy',
      shortLabel: { ar: 'التركيز على الدقة', en: 'Accuracy Focus' },
      concept: { ar: 'التركيز على الدقة (Accuracy Focus)', en: 'Accuracy Focus' },
      operationalDefinition: { ar: 'توجيه المشارك عند القراءة الأولى إلى تقييم الدقة بدل الاهتمام.', en: 'Instructing participants on first reading to rate accuracy instead of interest.' },
      measurableIndicators: { ar: 'مقارنة أثر التكرار بين مجموعة «الدقة» ومجموعة «الاهتمام»', en: 'Compare the repetition effect between an accuracy group and an interest group' },
      collectionMethod: { ar: 'تصميم عاملي 2×2: التكرار × التعليمات', en: 'A 2×2 factorial design: repetition × instruction' },
      referenceIds: ['brashier-2020'],
    },
  ],
  caseStudy: {
    title: { ar: 'دراسة حالة نموذجية: عناوين صحية متداولة بين الطلبة', en: 'Worked Case Study: Health Headlines Circulating Among Students' },
    contextNote: { ar: 'مثال تعليمي: جميع الأرقام أدناه افتراضية، وضعت لتوضيح طريقة العرض لا بوصفها نتائج حقيقية.', en: 'Teaching example: every figure below is invented to show how to report results, not a real finding.' },
    steps: [
      {
        stepNumber: '01', shortLabel: { ar: '01 · الإشكالية', en: '01 · Problem' },
        title: { ar: 'سؤال عن التكرار لا عن «تأثير الإعلام»', en: 'A Question About Repetition, Not “Media Influence”' },
        content: { ar: 'تتداول مجموعات الطلبة عناوين صحية قصيرة تعود كل بضعة أسابيع. ضيّق السؤال حتى يصبح قابلاً للاختبار:', en: 'Student groups circulate short health headlines that resurface every few weeks. Narrow the question until it can be tested:' },
        exampleBox: { ar: '«هل يقيّم الطلبة العناوين الصحية التي صادفوها مرة سابقة على أنها أدق من عناوين مكافئة لم يصادفوها؟»', en: '“Do students rate health headlines they have met once before as more accurate than equivalent headlines they have not?”' },
        referenceIds: ['hasher-1977'],
      },
      {
        stepNumber: '02', shortLabel: { ar: '02 · الفرضيات', en: '02 · Hypotheses' },
        title: { ar: 'فرضية رئيسية وفرضية مقاومة', en: 'A Main Hypothesis and a Resistance Hypothesis' },
        content: { ar: 'أضف إلى فرضية الأثر فرضيةً عمّا يُضعفه، فهي ما يمنح الدراسة قيمة تطبيقية:', en: 'Alongside the effect, hypothesise what weakens it; that is what gives the study applied value:' },
        exampleBox: { ar: 'H1: العناوين المكررة أعلى تقييماً من الجديدة. H2: يتقلص الفرق لدى من طُلب منهم تقييم الدقة عند القراءة الأولى.', en: 'H1: Repeated headlines are rated higher than new ones. H2: The difference shrinks among those asked to judge accuracy on first reading.' },
        referenceIds: ['brashier-2020'],
      },
      {
        stepNumber: '03', shortLabel: { ar: '03 · التصميم', en: '03 · Design' },
        title: { ar: 'توزيع متوازن وإفصاح أخلاقي', en: 'Counterbalancing and an Ethical Debrief' },
        content: { ar: 'اختر 16 عنواناً (نصفها صحيح) متكافئة المعقولية. ما يتكرر في النسخة أ يكون جديداً في النسخة ب، فلا يختلط أثر التكرار بمحتوى العنوان.', en: 'Choose 16 headlines (half true) matched on plausibility. What repeats in version A is new in version B, so repetition is never confused with content.' },
        exampleBox: { ar: 'لا تترك مشاركاً يغادر وهو يحمل معلومة صحية خاطئة: اختم بقائمة التصحيحات مع مصادرها.', en: 'Never let a participant leave with a false health claim: end with a list of corrections and their sources.' },
      },
      {
        stepNumber: '04', shortLabel: { ar: '04 · التحليل', en: '04 · Analysis' },
        title: { ar: 'مقارنة المكرر بالجديد', en: 'Comparing Repeated With New' },
        content: { ar: 'احسب لكل مشارك نسبة العناوين الخاطئة التي قيّمها «أقرب إلى الصحة» (4 فأعلى) في كل شرط:', en: 'For each participant, compute the share of false headlines rated on the “true” side (4 or above) in each condition:' },
        exampleBox: { ar: 'صُنّف 41% من العناوين الخاطئة المكررة في جهة «الصحيح»، مقابل 28% من الخاطئة الجديدة: فرق 13 نقطة مئوية.', en: '41% of repeated false headlines landed on the “true” side, against 28% of new false ones: a difference of 13 percentage points.' },
        referenceIds: ['pennycook-2018'],
      },
      {
        stepNumber: '05', shortLabel: { ar: '05 · النتيجة', en: '05 · Findings' },
        title: { ar: 'نتيجة وتوصية في حدود التجربة', en: 'A Finding and a Recommendation Within Bounds' },
        content: { ar: 'اربط النتيجة بتوصية مهنية يستطيع محرر أو مربٍّ إعلامي استخدامها:', en: 'Link the result to a recommendation an editor or media educator can use:' },
        exampleBox: { ar: '«رفع تعرّض واحد احتمال تصنيف عنوان خاطئ على أنه صحيح بمقدار 13 نقطة؛ لذا يُنصح بألا تكرر مواد التصحيح نص الادعاء في العنوان. وتبقى النتيجة محدودة بعينة طلابية وفاصل زمني قصير.»', en: '“A single prior exposure raised the chance of classing a false headline as true by 13 points; corrections should therefore avoid repeating the claim in their own headline. The result is limited to a student sample and a short delay.”' },
        referenceIds: ['henderson-2021'],
      },
    ],
    chart: {
      stepNumber: '04',
      visible: { label: { ar: 'عناوين خاطئة مكررة قُيّمت «صحيحة»', en: 'Repeated false headlines rated “true”' }, pct: 41 },
      baseline: { label: { ar: 'عناوين خاطئة جديدة قُيّمت «صحيحة»', en: 'New false headlines rated “true”' }, pct: 28 },
      gapLabel: { ar: 'أثر التكرار', en: 'Repetition effect' },
    },
    labState: 'r1-p30-c0-d1-s481',
  },
  checklist: [
    { id: 'truth-chk-new', criterion: { ar: 'لديّ عبارات جديدة غير مكررة للمقارنة.', en: 'I have new, unrepeated statements for comparison.' }, explanation: { ar: 'من دونها لا يمكن عزل أثر التكرار.', en: 'Without them the effect of repetition cannot be isolated.' } },
    { id: 'truth-chk-pilot', criterion: { ar: 'اختبرتُ معقولية العبارات على عينة مستقلة.', en: 'I pretested plausibility on an independent sample.' }, explanation: { ar: 'العبارات البديهية أو المستحيلة تخفي الأثر.', en: 'Obvious or impossible claims hide the effect.' } },
    { id: 'truth-chk-balance', criterion: { ar: 'وازنتُ بين النسختين بحيث تظهر كل عبارة مكررة وجديدة.', en: 'I counterbalanced so every statement appears both repeated and new.' }, explanation: { ar: 'يفصل أثر التكرار عن أثر المحتوى.', en: 'Separates the effect of repetition from the effect of content.' } },
    { id: 'truth-chk-debrief', criterion: { ar: 'أعددتُ إفصاحاً ختامياً يصحّح كل عبارة خاطئة.', en: 'I prepared a debrief correcting every false statement.' }, explanation: { ar: 'مسؤولية أخلاقية: تجربتك نفسها تكرر معلومات خاطئة.', en: 'An ethical duty: your own study repeats false information.' } },
    { id: 'truth-chk-relative', criterion: { ar: 'كتبتُ «بدت أصدق» لا «صدّقها الجمهور».', en: 'I wrote “seemed truer”, not “the audience believed it”.' }, explanation: { ar: 'الأثر فرق نسبي على مقياس.', en: 'The effect is a relative difference on a scale.' } },
  ],
  worksheet: {
    fields: [
      { id: 'claims', label: { ar: 'نوع الادعاءات', en: 'Type of claims' }, placeholder: { ar: 'عناوين صحية قصيرة', en: 'short health headlines' } },
      { id: 'group', label: { ar: 'المشاركون', en: 'Participants' }, placeholder: { ar: 'طلبة السنة الأولى جامعي', en: 'first-year university students' } },
      { id: 'items', label: { ar: 'عدد العبارات', en: 'Number of statements' }, placeholder: { ar: '16 عبارة نصفها صحيح', en: '16 statements, half of them true' } },
      { id: 'delay', label: { ar: 'الفاصل بين التعرّض والحكم', en: 'Delay between exposure and judgement' }, placeholder: { ar: 'ثلاثة أيام', en: 'three days' } },
      { id: 'sample', label: { ar: 'حجم العينة', en: 'Sample size' }, placeholder: { ar: '96 مشاركاً', en: '96 participants' } },
    ],
    template: {
      ar: 'تختبر هذه الدراسة ما إذا كان التعرّض المسبق يرفع الصدق المُدرَك في مجال {claims} لدى {group}. يقرأ المشاركون ({sample}) نصف المواد في المرحلة الأولى، ثم يقيّمون بعد {delay} دقة المجموعة الكاملة ({items}) على مقياس من 1 إلى 6. وتتبادل نسختان متوازنتان المكرر والجديد، وتُختبر معقولية العبارات مسبقاً على عينة مستقلة. المتغير التابع هو فرق متوسط الصدق المُدرَك بين المكرر والجديد. وتُختتم الجلسة بإفصاح يصحّح كل عبارة خاطئة.',
      en: 'This study tests whether prior exposure raises perceived truth for {claims} among {group}. Participants ({sample}) read half of the items in phase one and, after {delay}, rate the accuracy of the full set ({items}) on a 1–6 scale. Two counterbalanced versions swap repeated and new items, and plausibility is pretested on an independent sample. The dependent variable is the difference in mean perceived truth between repeated and new items. The session ends with a debrief correcting every false statement.',
    },
  },
};
