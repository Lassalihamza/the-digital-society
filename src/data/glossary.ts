import type { Language } from '../types/platform';

/**
 * Key terms that open in place when a reader taps them in a chapter. The key is
 * the exact bold text in the chapter; wording restates the chapters' own claims.
 */
export const GLOSSARY: Record<Language, Readonly<Record<string, string>>> = {
  ar: {
    'وهم الأغلبية': 'حالة شبكية يبدو فيها رأي قليل الانتشار شائعاً لدى كثيرين، لأن من يحملونه كثيرو الصلات.',
    'مناخ الرأي العام الفعلي': 'توزّع الآراء كما هو في المجتمع كله، سواء قيلت أم لم تُقَل.',
    'مناخ الرأي العام المُدرَك': 'توزّع الآراء كما يبدو لفرد واحد من موقعه. قد يبتعد كثيراً عن الفعلي.',
    'تدفق الاتصال على مرحلتين': 'تصل الرسالة من الوسيلة إلى أشخاص متابعين بنشاط، ثم منهم إلى من حولهم.',
    'قادة الرأي': 'أشخاص يستشيرهم محيطهم في موضوع ما. قد يكون زميلك في القسم، لا مشهوراً بالضرورة.',
    'لولب الصمت': 'من يظن رأيه أقلية يميل إلى السكوت، فيبدو رأيه أضعف، فيسكت غيره.',
    'المُشغِّل الإدراكي': 'الانطباع الذي يطلق السلوك: أظن أنني أقلية، إذن أصمت.',
    'بيئته الاتصالية المباشرة': 'من تتابعهم وتسمعهم فعلاً. هي عيّنتك الوحيدة من المجتمع، وليست عشوائية.',
    'مفارقة الصداقة': 'في المتوسط، لأصدقائك أصدقاء أكثر منك، لأن كثيري الصلات يظهرون في قوائم كثيرة.',
    'هندسة التعرّض والظهور': 'الترتيبات التي تحدد من يرى ماذا، قبل أي نقاش حول قوة الحجة.',
    'حاسة شبه إحصائية': 'تقدير مستمر وغير واعٍ غالباً لمن معك ومن ضدك. «شبه» لأنها بلا عيّنة ولا حساب.',
    'نواة صلبة': 'من يواصلون الكلام مهما بدا المناخ معادياً.',
    'النمذجة القائمة على الوكلاء': 'محاكاة يتبع فيها كل فرد قاعدة بسيطة، ثم نراقب ما ينشأ عن الجميع.',
    'أثر الحقيقة الوهمية': 'العبارة التي صادفتها من قبل تبدو أصدق من عبارة جديدة مماثلة لها.',
    'بنية التعرّض': 'من يرى ماذا، وكم مرة. التكرار قرار يتخذه من يملك القناة.',
    'سلاسة المعالجة': 'سهولة قراءة الرسالة أو فهمها. نقرأ هذه السهولة أحياناً على أنها علامة صدق.',
    'الانتقاء الخوارزمي': 'اختيار آلي لما يظهر لك ولترتيبه، لا لما هو موجود.',
    'بوّاب': 'من يقرر ما يمر إلى الجمهور وما يُهمل.',
    'التدفقات المنتقاة': 'ما يصلك حصيلة صحفيين وأصدقاء ومعلنين وخوارزميات، واختياراتك أنت.',
    'التفاعل': 'نقرات وتعليقات ومشاركات. تقيس ردّ الفعل، لا الرضا ولا الموافقة.',
    'فقاعة الترشيح': 'استعارة تقول إن التخصيص يعزلك عمّا يخالفك. الأدلة عليها أضعف من شهرتها.',
  },
  en: {
    'Majority Illusion': 'A network condition in which an uncommon view looks widespread to many people, because those who hold it are well connected.',
    'actual climate of public opinion': 'How views are really spread across the whole society, spoken or not.',
    'perceived climate of public opinion': 'How views seem to be spread from where one person stands. It can sit far from the actual one.',
    'Two-Step Flow of Communication': 'Messages travel from media to people who follow them closely, and from them to those around them.',
    'opinion leaders': 'People others consult on a topic. Often a classmate or colleague, not a celebrity.',
    'Spiral of Silence': 'People who think their view is a minority tend to go quiet, which makes it look weaker, which quiets others.',
    'perceptual trigger': 'The impression that sets off the behaviour: I think I am outnumbered, so I say nothing.',
    'immediate communicative circle': 'The people you actually follow and hear. It is your only sample of society, and it is not random.',
    'Friendship Paradox': 'On average your friends have more friends than you do, because well-connected people appear on many lists.',
    'exposure architecture': 'The arrangements that decide who sees what, before anyone weighs the argument.',
    'hard core': 'Those who keep talking however hostile the climate looks.',
    'agent-based modelling': 'A simulation where each person follows a simple rule, and we watch what emerges from all of them.',
    'Illusory Truth Effect': 'A statement you have met before seems truer than a comparable new one.',
    'structure of exposure': 'Who sees what, and how often. Repetition is a decision made by whoever holds the channel.',
    'Processing fluency': 'How easy a message is to read or grasp. We sometimes read that ease as a sign of truth.',
    'Algorithmic curation': 'Automated choice of what you are shown and in what order, not of what exists.',
    'gatekeeper': 'Whoever decides what passes to the public and what is dropped.',
    'curated flows': 'What reaches you is the joint work of journalists, friends, advertisers, algorithms and your own choices.',
    'engagement': 'Clicks, comments and shares. It measures reaction, not satisfaction or agreement.',
    'filter bubble': 'A metaphor: personalisation seals you off from what you disagree with. It is better known than it is proven.',
  },
};
