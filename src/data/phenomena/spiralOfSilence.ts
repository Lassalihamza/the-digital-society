import type { Language } from '../../types/platform';
import type { PhenomenonAppliedGuide } from '../../types/phenomenon';
import { buildTheory } from './buildTheory';
import type { PhenomenonTheoryContent } from './majorityIllusion';

export const SPIRAL_THEORY: Record<Language, PhenomenonTheoryContent> = {
  ar: buildTheory('spiral-of-silence', 'ar', {
    subtitle:
      'كيف يتحوّل تقديرنا لما يراه الآخرون إلى قرار بالكلام أو الصمت، وكيف تصنع قرارات الصمت الفردية رأياً عاماً لا يشبه أصحابه.',
    minutes: 6,
    sections: [
      {
        id: 'concept',
        shortLabel: 'المفهوم الاتصالي',
        title: 'الرأي العام بوصفه ما يمكن قوله علناً',
        paragraphs: [
          'تقترح إليزابيث نويل-نيومان تعريفاً مختلفاً للرأي العام: ليس مجموع الآراء التي يحملها الناس، بل الآراء التي يستطيعون **التعبير عنها علناً دون أن يعزلوا أنفسهم** [[noelle-neumann-1974]]. ومن هنا تنشأ مسافة بين الرأي الخاص والرأي المُعلن، وهي المسافة التي تدرسها نظرية **لولب الصمت** {{(Spiral of Silence)}}.',
          'تبدأ العملية بفرد يقدّر اتجاه الرأي من حوله. إن شعر أن موقفه يكسب أرضاً تحدّث بثقة، وإن شعر أنه يتراجع مال إلى الصمت. لكن صمته يصبح بدوره معلومة يقرؤها الآخرون، فيبدو الرأي الذي سكت عنه أضعف مما هو عليه، فيسكت غيره. هذا التعاقب هو ما يجعل الصمت **لولباً** لا حدثاً منفرداً.',
        ],
        pullQuote:
          'في لولب الصمت قد لا يغيّر أحدٌ رأيه، ومع ذلك يتغيّر الرأي العام المسموع بالكامل.',
      },
      {
        id: 'roots',
        shortLabel: 'الجذور النظرية',
        title: 'أربع ركائز يقوم عليها اللولب',
        paragraphs: [
          'تجمع النظرية بين علم النفس الاجتماعي ودراسات تأثير وسائل الإعلام، وتستند في صيغتها الموسّعة إلى سلسلة من الافتراضات المترابطة [[noelle-neumann-1993]].',
        ],
        subsections: [
          {
            title: 'أولاً: الخوف من العزلة',
            paragraphs: [
              'تستند النظرية إلى تجارب سولومون آش، حيث وافق بعض المشاركين علناً على إجابة خاطئة بوضوح لأن المجموعة كلها أجمعت عليها [[asch-1956]]. الدرس هنا أن الضغط الاجتماعي قادر على تغيير **ما نقوله** قبل أن يغيّر **ما نعتقده**.',
            ],
          },
          {
            title: 'ثانياً: الحاسة شبه الإحصائية',
            paragraphs: [
              'يمتلك الأفراد **حاسة شبه إحصائية** {{(Quasi-Statistical Sense)}} يرصدون بها مناخ الرأي: من يتحدث، ومن يتردد، وأي موقف يبدو صاعداً. وهي حاسة نشطة لكنها ليست دقيقة، إذ تعتمد على ما هو **ظاهر** لا على ما هو **موجود** [[noelle-neumann-1993]].',
            ],
          },
          {
            title: 'ثالثاً: وسائل الإعلام مصدراً لمناخ الرأي',
            paragraphs: [
              'لا يستمد الفرد تقديره من محيطه فقط، بل أيضاً من التغطية الإعلامية. وحين تكرر الوسائل موقفاً واحداً بانسجام، قد ينشأ مناخ رأي **مزدوج**: ما يقوله الناس حولك شيء، وما توحي به التغطية شيء آخر [[noelle-neumann-1993]].',
            ],
          },
          {
            title: 'رابعاً: النواة الصلبة',
            paragraphs: [
              'لا يصمت الجميع. تبقى **نواة صلبة** {{(Hard Core)}} تواصل الكلام مهما بدا المناخ معادياً [[noelle-neumann-1993]]. كما يختلف الأفراد في استعدادهم للرقابة الذاتية، وهو فرق يمكن قياسه بمقياس مخصص [[hayes-2005]].',
            ],
          },
        ],
      },
      {
        id: 'mechanism',
        shortLabel: 'آلية اللولب',
        title: 'من قرار فردي إلى نتيجة جماعية',
        paragraphs: [
          'أهمية النظرية لطالب الإعلام أنها تربط مستويين: المستوى الفردي (هل أتحدث؟) والمستوى الجماعي (كيف يبدو الرأي العام؟). ولأن هذا الانتقال ديناميكي، لجأ باحثون إلى **النمذجة القائمة على الوكلاء** لدراسة نشوء اللولب من تفاعلات محلية وعلاقته بحجم الشبكة الشخصية [[sohn-geidner-2016]].',
          'وتلتقي النظرية هنا مع وهم الأغلبية: إن كان ما تراه في محيطك منحازاً، فأنت تتخذ قرار الصمت بناءً على عينة منحازة. وقد أظهر نموذج محاكاة أن حسابات آلية لا تتجاوز 2–4% من الشبكة قد تكفي لقلب مناخ الرأي في بيئة شديدة الاستقطاب، بحسب موقعها وكثافة الشبكة [[ross-2019]].',
        ],
      },
      {
        id: 'evidence',
        shortLabel: 'الأدلة والحدود',
        title: 'ماذا تقول الأدلة، وأين تقف؟',
        paragraphs: [
          'وجد أول تحليل بعدي لدراسات الاستبيان علاقة ذات دلالة لكنها صغيرة جداً بين التأييد المُدرَك والاستعداد للتحدث [[glynn-1997]]. وبعد عقدين، جمع تحليل أوسع 66 دراسة وأكثر من 27,000 مشارك فوجد علاقة موجبة صغيرة {{(r = .10)}}، لا تضعف في البيئات الرقمية، وتكون أوضح {{(r = .34)}} حين يتحدث الناس مع الأهل والأصدقاء والجيران عن قضايا تمس حياتهم مباشرة [[matthes-2018]].',
          'أما على وسائل التواصل، فقد وجد استبيان أمريكي أن الناس كانوا أقل استعداداً لمناقشة قضية سنودن عبر المنصات منها وجهاً لوجه، وأن شعورهم بموافقة جمهورهم زاد استعدادهم للكلام [[hampton-2014]].',
        ],
        callout: {
          title: 'تمييز منهجي: الصمت ليس دليلاً على اللولب',
          body: 'قد يصمت الناس لأنهم غير مهتمين، أو لا يعرفون، أو يفضّلون الخصوصية. لا يصح الحديث عن **لولب صمت** إلا إذا قست ثلاثة أشياء معاً: الرأي الخاص، ومناخ الرأي المُدرَك، والاستعداد للتعبير. وحجم الأثر الصغير في الأدبيات يعني أن الادعاءات الكبيرة تحتاج عينات كبيرة.',
        },
      },
      {
        id: 'bridge',
        shortLabel: 'جسر إلى المختبر',
        title: 'جسر المفاهيم: من النظرية إلى مجتمع من 140 فرداً',
        paragraphs: [
          'في المختبر، لكل فرد رأي خاص **لا يتغير أبداً**، وعتبة شخصية للخوف. وفي كل خطوة يعيد بعض الأفراد تقدير المناخ من جيرانهم ومن الإعلام، ثم يقررون الكلام أو الصمت. هذه محاكاة توضيحية اخترنا معاملاتها لإبراز الآلية، وليست تقديراً لمجتمع حقيقي.',
        ],
      },
    ],
    bridgeRows: [
      {
        id: 'fear',
        communicationTerm: 'الخوف من العزلة',
        communicationSubterm: 'Fear of Isolation',
        communicationExplanation: 'الكلفة الاجتماعية المتوقعة للتعبير عن رأي يبدو أقلية.',
        labRepresentation: 'نسبة التأييد التي يحتاجها الفرد قبل أن يتكلم',
        labTechnicalTerm: 'Speaking threshold',
      },
      {
        id: 'sense',
        communicationTerm: 'الحاسة شبه الإحصائية',
        communicationSubterm: 'Quasi-Statistical Sense',
        communicationExplanation: 'تقدير الفرد لمن هم معه ومن هم ضده.',
        labRepresentation: 'نسبة الأصوات المسموعة بين الجيران، ممزوجة بالتغطية الإعلامية',
        labTechnicalTerm: 'Perceived share',
      },
      {
        id: 'media',
        communicationTerm: 'مناخ الرأي الإعلامي',
        communicationSubterm: 'Media Climate',
        communicationExplanation: 'الاتجاه الذي توحي به التغطية المتكررة.',
        labRepresentation: 'وزن الإعلام، وحصة رأي الأقلية من التغطية',
        labTechnicalTerm: 'Media weight · Coverage',
      },
      {
        id: 'core',
        communicationTerm: 'النواة الصلبة',
        communicationSubterm: 'Hard Core',
        communicationExplanation: 'من يواصلون الكلام مهما كان المناخ.',
        labRepresentation: 'نسبة من الأقلية تتحدث دائماً',
        labTechnicalTerm: 'Always-vocal share',
      },
      {
        id: 'public',
        communicationTerm: 'الرأي العام المُعلن',
        communicationSubterm: 'Expressed Public Opinion',
        communicationExplanation: 'ما يُسمع في الفضاء العام، لا ما يُعتقد.',
        labRepresentation: 'حصة رأي الأقلية من الأصوات المسموعة',
        labTechnicalTerm: 'Voiced share',
      },
    ],
    nextTitle: 'شاهد أغلبيةً تختفي دون أن تغيّر رأيها',
    nextDescription:
      'توقّع أولاً، ثم شغّل المحاكاة خطوة بخطوة، وابحث عن الظروف التي ينكسر فيها اللولب.',
  }),
  en: buildTheory('spiral-of-silence', 'en', {
    subtitle:
      'How our sense of what others think becomes a decision to speak or stay quiet, and how those private silences build a public opinion that does not resemble the people behind it.',
    minutes: 6,
    sections: [
      {
        id: 'concept',
        shortLabel: 'Communicative Concept',
        title: 'Public Opinion as What Can Be Said Aloud',
        paragraphs: [
          'Elisabeth Noelle-Neumann proposed a different definition of public opinion: not the sum of the views people hold, but the views they can **express in public without isolating themselves** [[noelle-neumann-1974]]. That opens a distance between private and expressed opinion, and this distance is what the **Spiral of Silence** studies.',
          'It begins with a person gauging which way opinion is moving. If their position seems to be gaining ground they speak with confidence; if it seems to be losing, they lean towards silence. But silence is itself information that others read: the unspoken view now looks weaker than it is, so someone else goes quiet too. That sequence is what makes silence a **spiral** rather than a single event.',
        ],
        pullQuote:
          'In a spiral of silence nobody has to change their mind for the audible public opinion to change completely.',
      },
      {
        id: 'roots',
        shortLabel: 'Theoretical Roots',
        title: 'Four Pillars Beneath the Spiral',
        paragraphs: [
          'The theory joins social psychology with media-effects research, and in its extended form rests on a chain of linked assumptions [[noelle-neumann-1993]].',
        ],
        subsections: [
          {
            title: '1. Fear of isolation',
            paragraphs: [
              'The theory draws on Solomon Asch’s experiments, in which some participants publicly agreed with a plainly wrong answer because the whole group had given it [[asch-1956]]. The lesson is that social pressure can change **what we say** before it changes **what we believe**.',
            ],
          },
          {
            title: '2. The quasi-statistical sense',
            paragraphs: [
              'People monitor the climate of opinion: who is talking, who is hesitating, which position seems to be rising. This sense is active but not accurate, because it relies on what is **visible**, not on what **exists** [[noelle-neumann-1993]].',
            ],
          },
          {
            title: '3. Media as a source of the opinion climate',
            paragraphs: [
              'People do not judge the climate from their surroundings alone, but also from media coverage. When outlets consistently repeat one position, a **dual climate** of opinion can form: what those around you say is one thing, what the coverage implies is another [[noelle-neumann-1993]].',
            ],
          },
          {
            title: '4. The hard core',
            paragraphs: [
              'Not everyone falls silent. A **hard core** keeps talking however hostile the climate looks [[noelle-neumann-1993]]. People also differ in their willingness to self-censor, a difference that can be measured with a dedicated scale [[hayes-2005]].',
            ],
          },
        ],
      },
      {
        id: 'mechanism',
        shortLabel: 'The Mechanism',
        title: 'From an Individual Decision to a Collective Outcome',
        paragraphs: [
          'For a media student, the theory’s value is that it connects two levels: the individual (do I speak?) and the collective (what does public opinion look like?). Because that passage is dynamic, researchers have turned to **agent-based modelling** to study how the spiral arises from local interaction and how it relates to the size of personal networks [[sohn-geidner-2016]].',
          'This is where the theory meets the Majority Illusion: if what you see around you is skewed, you are deciding whether to stay silent on the basis of a skewed sample. One simulation model found that in a highly polarised setting, bots making up as little as 2–4% of a network can be enough to tip the opinion climate, depending on their position and the network’s density [[ross-2019]].',
        ],
      },
      {
        id: 'evidence',
        shortLabel: 'Evidence & Limits',
        title: 'What the Evidence Says, and Where It Stops',
        paragraphs: [
          'The first meta-analysis of survey studies found a significant but very small relationship between perceived support and willingness to speak [[glynn-1997]]. Two decades later a broader one pooled 66 studies and more than 27,000 participants. It found a small positive relationship (r = .10), no weaker online, and clearer (r = .34) when people talk to family, friends and neighbours about obtrusive issues, those they experience directly [[matthes-2018]].',
          'On social media, a US survey found that people were less willing to discuss the Snowden story on platforms than face to face, and that sensing agreement from their audience made them more willing to talk [[hampton-2014]].',
        ],
        callout: {
          title: 'Methodological distinction: silence is not proof of a spiral',
          body: 'People may be quiet because they are uninterested, uninformed, or private. You can only speak of a **spiral of silence** if you measure three things together: private opinion, perceived opinion climate, and willingness to express. And the small effect in the literature means large claims need large samples.',
        },
      },
      {
        id: 'bridge',
        shortLabel: 'Bridge to the Lab',
        title: 'Concept Bridge: From Theory to a Community of 140',
        paragraphs: [
          'In the lab every person has a private opinion that **never changes**, and a personal fear threshold. At each step some of them re-estimate the climate from their neighbours and from the media, then decide to speak or stay silent. It is an illustrative simulation whose parameters were chosen to make the mechanism visible; it does not estimate any real society.',
        ],
      },
    ],
    bridgeRows: [
      {
        id: 'fear',
        communicationTerm: 'Fear of isolation',
        communicationExplanation: 'The expected social cost of voicing a view that looks like a minority.',
        labRepresentation: 'How much support a person needs before speaking',
        labTechnicalTerm: 'Speaking threshold',
      },
      {
        id: 'sense',
        communicationTerm: 'Quasi-statistical sense',
        communicationExplanation: 'A person’s estimate of who is with them and who is against.',
        labRepresentation: 'Share of audible neighbours, blended with media coverage',
        labTechnicalTerm: 'Perceived share',
      },
      {
        id: 'media',
        communicationTerm: 'Media climate',
        communicationExplanation: 'The direction implied by repeated coverage.',
        labRepresentation: 'Weight of the media, and the minority view’s share of coverage',
        labTechnicalTerm: 'Media weight · Coverage',
      },
      {
        id: 'core',
        communicationTerm: 'Hard core',
        communicationExplanation: 'Those who keep talking whatever the climate.',
        labRepresentation: 'A share of the minority that always speaks',
        labTechnicalTerm: 'Always-vocal share',
      },
      {
        id: 'public',
        communicationTerm: 'Expressed public opinion',
        communicationExplanation: 'What is heard in public, not what is believed.',
        labRepresentation: 'The minority view’s share of audible voices',
        labTechnicalTerm: 'Voiced share',
      },
    ],
    nextTitle: 'Watch a majority disappear without changing its mind',
    nextDescription:
      'Make a prediction, run the simulation step by step, then hunt for the conditions that break the spiral.',
  }),
};

export const SPIRAL_APPLIED: PhenomenonAppliedGuide = {
  subtitle: {
    ar: 'انتقل من «الناس يخافون الكلام» إلى تصميم يقيس الرأي الخاص، والمناخ المُدرَك، والاستعداد للتعبير، كلاً على حدة.',
    en: 'Move from “people are afraid to speak” to a design that measures private opinion, perceived climate and willingness to speak separately.',
  },
  problemFraming: {
    ar: 'الخطأ الأكثر شيوعاً هنا هو استنتاج الصمت من غياب التعليقات. تحليل المضمون يرى من تكلّم فقط؛ أما الصمت فلا يُقاس إلا بسؤال أصحابه.',
    en: 'The most common mistake here is inferring silence from missing comments. Content analysis only sees those who spoke; silence can only be measured by asking people.',
  },
  contrasts: [
    {
      id: 'spiral-evidence',
      stage: { ar: '01 · إثبات وجود الصمت', en: '01 · Establishing That Silence Exists' },
      shortLabel: { ar: '01 · دليل الصمت', en: '01 · Evidence' },
      flawedTheoreticalDraft: {
        ar: '«لاحظنا قلة التعليقات المعارضة، مما يؤكد وجود لولب صمت لدى الجمهور.»',
        en: '“We noticed few opposing comments, which confirms a spiral of silence among the audience.”',
      },
      flawedReason: {
        ar: 'قلة التعليقات قد تعني قلة المعارضين أو الحذف أو عدم الاهتمام، ولا تثبت وحدها أي خوف.',
        en: 'Few comments may mean few opponents, moderation, or indifference; on their own they prove no fear.',
      },
      soundAppliedDraft: {
        ar: '«من بين 210 مبحوثين، عارض 58% القرار في السؤال الخاص، لكن 21% فقط من المعارضين قالوا إنهم مستعدون للتعليق علناً، مقابل 49% من المؤيدين.»',
        en: '“Of 210 respondents, 58% opposed the decision when asked privately, yet only 21% of opponents said they would comment publicly, against 49% of supporters.”',
      },
      appliedReason: {
        ar: 'يقيس الرأي الخاص والاستعداد للتعبير بسؤالين منفصلين، ثم يقارن بين المعسكرين.',
        en: 'Measures private opinion and willingness to speak with separate questions, then compares the two camps.',
      },
      proofChips: [
        { ar: 'رأي خاص مقاس مباشرة', en: 'Private opinion measured directly' },
        { ar: 'مقارنة بين معسكرين', en: 'Two camps compared' },
      ],
    },
    {
      id: 'spiral-climate',
      stage: { ar: '02 · قياس مناخ الرأي المُدرَك', en: '02 · Measuring Perceived Climate' },
      shortLabel: { ar: '02 · المناخ المُدرَك', en: '02 · Climate' },
      flawedTheoreticalDraft: {
        ar: '«يشعر الأفراد بأنهم أقلية كما أوضحت نويل-نيومان، ولذلك يفضلون الصمت.»',
        en: '“Individuals feel they are a minority, as Noelle-Neumann explained, and therefore prefer silence.”',
      },
      flawedReason: {
        ar: 'يحلّ الاستشهاد محل القياس: لم يُسأل أحد عن تقديره للمناخ.',
        en: 'A citation stands in for a measurement: nobody was asked how they perceive the climate.',
      },
      soundAppliedDraft: {
        ar: '«قدّر المعارضون في المتوسط أن 34% فقط من زملائهم يشاركونهم الرأي، بينما بلغت النسبة الفعلية في العينة 58%، أي بفجوة قدرها 24 نقطة مئوية.»',
        en: '“Opponents estimated on average that only 34% of their peers agreed with them, whereas the actual share in the sample was 58%: a gap of 24 percentage points.”',
      },
      appliedReason: {
        ar: 'يحوّل «الحاسة شبه الإحصائية» إلى سؤال رقمي، ويقارنه بمرجع من العينة نفسها.',
        en: 'Turns the quasi-statistical sense into a numeric question and compares it with a baseline from the same sample.',
      },
      proofChips: [
        { ar: 'تقدير رقمي من المبحوث', en: 'Numeric estimate per respondent' },
        { ar: 'فجوة بالنقاط المئوية', en: 'Gap in percentage points' },
      ],
    },
    {
      id: 'spiral-cause',
      stage: { ar: '03 · الحديث عن السببية', en: '03 · Talking About Causation' },
      shortLabel: { ar: '03 · السببية', en: '03 · Causation' },
      flawedTheoreticalDraft: {
        ar: '«أثبت الاستبيان أن الخوف من العزلة هو سبب صمت الطلبة.»',
        en: '“The survey proved that fear of isolation is the cause of students’ silence.”',
      },
      flawedReason: {
        ar: 'استبيان في لحظة واحدة يكشف ارتباطاً، ولا يحدد أيهما سبق الآخر.',
        en: 'A one-off survey reveals association; it cannot say which came first.',
      },
      soundAppliedDraft: {
        ar: '«ارتبط التأييد المُدرَك بالاستعداد للتعبير ارتباطاً موجباً ضعيفاً (r = .14)، وهو قريب من متوسط الأدبيات (r = .10)؛ ولا يسمح التصميم المقطعي بالجزم بالسببية.»',
        en: '“Perceived support correlated weakly and positively with willingness to speak (r = .14), close to the literature average (r = .10); the cross-sectional design does not allow a causal claim.”',
      },
      appliedReason: {
        ar: 'يذكر حجم الأثر، ويقارنه بتحليل بعدي منشور، ويصرّح بحدود التصميم.',
        en: 'Reports the effect size, benchmarks it against a published meta-analysis, and states the design’s limits.',
      },
      proofChips: [
        { ar: 'حجم أثر مقارن بالأدبيات', en: 'Effect size benchmarked' },
        { ar: 'حدود التصميم معلنة', en: 'Design limits stated' },
      ],
    },
  ],
  operationalizationMatrix: [
    {
      id: 'op-private',
      shortLabel: { ar: 'الرأي الخاص', en: 'Private Opinion' },
      concept: { ar: 'الرأي الخاص (Private Opinion)', en: 'Private Opinion' },
      operationalDefinition: {
        ar: 'موقف المبحوث من القضية كما يصرّح به في استمارة مجهولة الهوية.',
        en: 'The respondent’s position on the issue as stated in an anonymous questionnaire.',
      },
      measurableIndicators: {
        ar: 'درجة على مقياس ليكرت من 5 نقاط (معارض بشدة ← مؤيد بشدة)',
        en: 'Score on a 5-point Likert scale (strongly oppose → strongly support)',
      },
      collectionMethod: {
        ar: 'استبيان ذاتي مجهول، يُطرح فيه هذا السؤال قبل أسئلة المناخ',
        en: 'Anonymous self-completed survey, asked before the climate questions',
      },
      referenceIds: ['noelle-neumann-1974'],
    },
    {
      id: 'op-climate',
      shortLabel: { ar: 'المناخ المُدرَك', en: 'Perceived Climate' },
      concept: { ar: 'مناخ الرأي المُدرَك (Perceived Climate)', en: 'Perceived Opinion Climate' },
      operationalDefinition: {
        ar: 'تقدير المبحوث لنسبة من يوافقونه الرأي الآن، ولاتجاه هذه النسبة مستقبلاً.',
        en: 'The respondent’s estimate of how many people share their view now, and where that share is heading.',
      },
      measurableIndicators: {
        ar: 'نسبة مئوية يقدّرها المبحوث لكل من: زملائه، والمجتمع، ومتابعيه',
        en: 'Estimated percentage, separately for peers, society and followers',
      },
      collectionMethod: {
        ar: 'سؤال رقمي مفتوح (0–100) لكل جماعة مرجعية',
        en: 'Open numeric question (0–100) for each reference group',
      },
      referenceIds: ['noelle-neumann-1993', 'matthes-2018'],
    },
    {
      id: 'op-willingness',
      shortLabel: { ar: 'الاستعداد للتعبير', en: 'Willingness to Speak' },
      concept: { ar: 'الاستعداد للتعبير (Willingness to Speak Out)', en: 'Willingness to Speak Out' },
      operationalDefinition: {
        ar: 'احتمال أن يصرّح المبحوث برأيه في موقف اجتماعي محدد أمام غرباء أو معارف.',
        en: 'How likely the respondent is to state their view in a specified social situation, before strangers or acquaintances.',
      },
      measurableIndicators: {
        ar: 'متوسط الاستعداد عبر مواقف: رحلة قطار، قاعة درس، تعليق علني',
        en: 'Mean willingness across scenarios: a train journey, a classroom, a public comment',
      },
      collectionMethod: {
        ar: 'أسئلة سيناريو على نمط «اختبار القطار»، بصيغة تناسب السياق المحلي',
        en: 'Scenario questions modelled on the train test, adapted to the local setting',
      },
      referenceIds: ['noelle-neumann-1993', 'hampton-2014'],
    },
    {
      id: 'op-selfcensor',
      shortLabel: { ar: 'الرقابة الذاتية', en: 'Self-Censorship' },
      concept: { ar: 'الاستعداد للرقابة الذاتية (Self-Censorship)', en: 'Willingness to Self-Censor' },
      operationalDefinition: {
        ar: 'ميل فردي ثابت نسبياً إلى حجب الرأي أمام جمهور يُتوقع أن يخالفه.',
        en: 'A fairly stable individual tendency to withhold opinion from an audience expected to disagree.',
      },
      measurableIndicators: {
        ar: 'الدرجة الكلية على مقياس الرقابة الذاتية، مع معامل ثبات (α)',
        en: 'Total score on the self-censorship scale, with reliability (α)',
      },
      collectionMethod: {
        ar: 'المقياس المنشور بعد ترجمته وترجمته العكسية وتحكيمه',
        en: 'The published scale, after translation, back-translation and expert review',
      },
      referenceIds: ['hayes-2005'],
    },
  ],
  caseStudy: {
    title: {
      ar: 'دراسة حالة نموذجية: صمت الطلبة حول تعديل نظام الحضور',
      en: 'Worked Case Study: Student Silence Over a New Attendance Rule',
    },
    contextNote: {
      ar: 'مثال تعليمي: جميع الأرقام أدناه افتراضية، وضعت لتوضيح طريقة العرض لا بوصفها نتائج حقيقية.',
      en: 'Teaching example: every figure below is invented to show how to report results, not a real finding.',
    },
    steps: [
      {
        stepNumber: '01',
        shortLabel: { ar: '01 · الإشكالية', en: '01 · Problem' },
        title: { ar: 'من ملاحظة إلى تساؤل قابل للقياس', en: 'From an Observation to a Measurable Question' },
        content: {
          ar: 'تمتلئ مجموعة الدفعة برسائل مؤيدة لنظام الحضور الجديد، بينما يشتكي الطلبة منه في الأحاديث الجانبية.',
          en: 'The class group is full of messages backing the new attendance rule, while students complain about it in side conversations.',
        },
        exampleBox: {
          ar: '«هل يرتبط استعداد الطلبة المعارضين للتعبير في مجموعة الدفعة بتقديرهم لنسبة من يوافقونهم الرأي؟»',
          en: '“Is opposing students’ willingness to speak in the class group related to how many peers they believe agree with them?”',
        },
        referenceIds: ['noelle-neumann-1974'],
      },
      {
        stepNumber: '02',
        shortLabel: { ar: '02 · الفرضيات', en: '02 · Hypotheses' },
        title: { ar: 'فرضيات يمكن أن تخطئ', en: 'Hypotheses That Could Turn Out Wrong' },
        content: {
          ar: 'صُغ الفرضيات بحيث تسمح البيانات برفضها:',
          en: 'Word the hypotheses so the data are able to reject them:',
        },
        exampleBox: {
          ar: 'H1: كلما ارتفع التأييد المُدرَك زاد الاستعداد للتعبير. H2: يقلّل المعارضون من تقدير حجم معسكرهم الفعلي. H3: العلاقة أقوى لدى أصحاب الدرجات العالية في الرقابة الذاتية.',
          en: 'H1: Higher perceived support goes with greater willingness to speak. H2: Opponents underestimate the real size of their camp. H3: The link is stronger among students high in self-censorship.',
        },
        referenceIds: ['matthes-2018', 'hayes-2005'],
      },
      {
        stepNumber: '03',
        shortLabel: { ar: '03 · العينة', en: '03 · Sample' },
        title: { ar: 'العينة والأداة والأخلاقيات', en: 'Sample, Instrument and Ethics' },
        content: {
          ar: 'استبيان مجهول لعينة طبقية من 210 طلبة عبر ثلاثة أقسام. يُسأل عن الرأي الخاص أولاً حتى لا تؤثر فيه أسئلة المناخ.',
          en: 'An anonymous survey of a stratified sample of 210 students in three departments. Private opinion comes first so the climate questions cannot colour it.',
        },
        exampleBox: {
          ar: 'الأخلاقيات جزء من المنهج: لا تجمع أسماء، ولا تقتبس من مجموعة خاصة دون إذن، ووضّح أن الصمت خيار مشروع.',
          en: 'Ethics are part of the method: collect no names, never quote a private group without permission, and make clear that staying silent is legitimate.',
        },
      },
      {
        stepNumber: '04',
        shortLabel: { ar: '04 · التحليل', en: '04 · Analysis' },
        title: { ar: 'مقارنة ما يُعتقد بما يُسمع', en: 'Comparing What Is Believed With What Is Heard' },
        content: {
          ar: 'ضع نسبة المعارضة في الاستبيان بجانب نسبتها في رسائل المجموعة خلال الأسبوع نفسه:',
          en: 'Put opposition in the survey next to opposition among the group’s messages in the same week:',
        },
        exampleBox: {
          ar: 'عارض 58% من الطلبة القرار سراً، بينما كانت 19% فقط من الرسائل معارضة: فجوة قدرها 39 نقطة مئوية.',
          en: '58% of students opposed the rule in private, while only 19% of messages did: a gap of 39 percentage points.',
        },
        referenceIds: ['glynn-1997'],
      },
      {
        stepNumber: '05',
        shortLabel: { ar: '05 · النتيجة', en: '05 · Findings' },
        title: { ar: 'صياغة نتيجة بحجم الدليل', en: 'Writing a Finding the Size of the Evidence' },
        content: {
          ar: 'اربط الفجوة بالنظرية، ثم اذكر التفسيرات البديلة التي لم يستبعدها تصميمك:',
          en: 'Tie the gap to the theory, then name the alternative explanations your design did not rule out:',
        },
        exampleBox: {
          ar: '«تتسق الفجوة بين المعارضة الخاصة (58%) والمعلنة (19%) مع لولب الصمت، وتدعمها علاقة موجبة ضعيفة بين التأييد المُدرَك والاستعداد للتعبير؛ غير أن قلة الاهتمام أو إشراف المجموعة يبقيان تفسيرين محتملين.»',
          en: '“The gap between private (58%) and voiced (19%) opposition is consistent with a spiral of silence and is supported by a weak positive link between perceived support and willingness to speak; low interest or group moderation remain possible explanations.”',
        },
        referenceIds: ['matthes-2018'],
      },
    ],
    chart: {
      stepNumber: '04',
      visible: { label: { ar: 'المعارضة في الاستبيان المجهول', en: 'Opposition in the anonymous survey' }, pct: 58 },
      baseline: { label: { ar: 'المعارضة في رسائل المجموعة', en: 'Opposition in group messages' }, pct: 19 },
      gapLabel: { ar: 'فجوة الصمت', en: 'Silence gap' },
    },
    labState: 'm42-v80-f55-w20-c70-n0-s481',
  },
  checklist: [
    {
      id: 'spiral-chk-three',
      criterion: { ar: 'قستُ الرأي الخاص والمناخ المُدرَك والاستعداد للتعبير بثلاثة أسئلة منفصلة.', en: 'I measured private opinion, perceived climate and willingness to speak with three separate questions.' },
      explanation: { ar: 'من دون الثلاثة معاً لا يمكن الحديث عن لولب.', en: 'Without all three there is no spiral to speak of.' },
    },
    {
      id: 'spiral-chk-absence',
      criterion: { ar: 'لم أستنتج الصمت من غياب التعليقات وحده.', en: 'I did not infer silence from missing comments alone.' },
      explanation: { ar: 'الغياب له أسباب كثيرة: الحذف، والملل، وقلة العدد.', en: 'Absence has many causes: moderation, boredom, small numbers.' },
    },
    {
      id: 'spiral-chk-group',
      criterion: { ar: 'حدّدتُ الجماعة المرجعية في سؤال المناخ (زملاء، مجتمع، متابعون).', en: 'I named the reference group in the climate question (peers, society, followers).' },
      explanation: { ar: 'يختلف الأثر باختلاف من نتخيل أنه يسمعنا.', en: 'The effect depends on who we imagine is listening.' },
    },
    {
      id: 'spiral-chk-effect',
      criterion: { ar: 'ذكرتُ حجم الأثر وقارنته بالتحليلات البعدية المنشورة.', en: 'I reported an effect size and compared it with published meta-analyses.' },
      explanation: { ar: 'المتوقع أثر صغير قريب من r = .10.', en: 'Expect a small effect, around r = .10.' },
    },
    {
      id: 'spiral-chk-cause',
      criterion: { ar: 'تجنبتُ لغة السببية إن كان تصميمي مقطعياً.', en: 'I avoided causal language if my design is cross-sectional.' },
      explanation: { ar: 'استخدم «يرتبط بـ» بدل «يؤدي إلى».', en: 'Write “is associated with”, not “leads to”.' },
    },
  ],
  worksheet: {
    fields: [
      { id: 'issue', label: { ar: 'القضية الخلافية', en: 'The contested issue' }, placeholder: { ar: 'نظام الحضور الجديد', en: 'the new attendance rule' } },
      { id: 'group', label: { ar: 'الجماعة المدروسة', en: 'The group you study' }, placeholder: { ar: 'طلبة السنة الثالثة إعلام', en: 'third-year media students' } },
      { id: 'space', label: { ar: 'فضاء التعبير العلني', en: 'The public setting' }, placeholder: { ar: 'مجموعة الدفعة على فيسبوك', en: 'the class Facebook group' } },
      { id: 'sample', label: { ar: 'حجم العينة وطريقة اختيارها', en: 'Sample size and selection' }, placeholder: { ar: '210 مبحوثين بعينة طبقية', en: '210 respondents, stratified sample' } },
      { id: 'reference', label: { ar: 'الجماعة المرجعية في سؤال المناخ', en: 'Reference group in the climate question' }, placeholder: { ar: 'زملاء الدفعة', en: 'classmates' } },
    ],
    template: {
      ar: 'تختبر هذه الدراسة ما إذا كان استعداد {group} للتعبير عن رأيهم في {issue} داخل {space} يرتبط بتقديرهم لنسبة من يوافقونهم الرأي. وتعتمد على استبيان مجهول ({sample}) يقيس ثلاثة متغيرات منفصلة: الرأي الخاص (ليكرت 5 نقاط)، ومناخ الرأي المُدرَك (تقدير 0–100 لنسبة الموافقين بين {reference})، والاستعداد للتعبير (أسئلة سيناريو). وتُقارن نسبة كل رأي في الاستبيان بنسبته في {space} خلال الفترة نفسها. ولا يسمح التصميم المقطعي باستنتاج السببية.',
      en: 'This study tests whether the willingness of {group} to express their opinion on {issue} in {space} is related to how many people they believe agree with them. It uses an anonymous survey ({sample}) measuring three separate variables: private opinion (5-point Likert), perceived opinion climate (a 0–100 estimate of agreement among {reference}), and willingness to speak (scenario questions). The share of each opinion in the survey is compared with its share in {space} over the same period. The cross-sectional design does not support causal inference.',
    },
  },
};
