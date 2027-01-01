import type { BilingualText } from '../types/phenomenon';

interface SnippetSet {
  calm: readonly BilingualText[];
  heated: readonly BilingualText[];
}

/** Invented posts about one neutral proposal: closing the campus to cars. */
export const FEED_SNIPPETS: Record<'support' | 'oppose', SnippetSet> = {
  support: {
    calm: [
      { ar: 'جرّبت المشي من المحطة إلى الكلية اليوم: تسع دقائق فقط.', en: 'Walked from the station to my faculty today: nine minutes.' },
      { ar: 'ساحة بلا سيارات تعني مكاناً نجلس فيه بين المحاضرات.', en: 'A square without cars means somewhere to sit between lectures.' },
      { ar: 'أؤيد الفكرة إن توفرت حافلة داخلية منتظمة.', en: 'I’m in favour, as long as there is a regular shuttle.' },
      { ar: 'جامعات كثيرة جرّبت ذلك. لنبدأ بفصل تجريبي.', en: 'Plenty of universities have tried this. Let’s start with a trial term.' },
    ],
    heated: [
      { ar: 'من يرفض خطوة بسيطة كهذه لا يفكر إلا في نفسه!', en: 'Anyone who rejects a step this small only thinks of themselves!' },
      { ar: 'كفى! السيارات تخنقنا منذ سنوات وأنتم تتفرجون!', en: 'Enough! Cars have been choking us for years while you just watch!' },
      { ar: 'المعترضون يدافعون عن كسلهم لا عن حقوقهم.', en: 'The objectors are defending their laziness, not their rights.' },
      { ar: 'عار علينا أن نناقش هذا في هذا العصر!', en: 'It’s shameful that we are still debating this!' },
    ],
  },
  oppose: {
    calm: [
      { ar: 'أسكن بعيداً، وآخر حافلة تغادر قبل نهاية محاضرتي.', en: 'I live far away, and the last bus leaves before my lecture ends.' },
      { ar: 'أفضّل تنظيم المواقف أولاً قبل إغلاق الحرم كاملاً.', en: 'I’d rather see parking organised first, before closing the whole campus.' },
      { ar: 'ماذا عن الأساتذة الذين ينقلون معدات المختبر؟', en: 'What about staff who carry lab equipment?' },
      { ar: 'لست مقتنعاً بعد. أريد رؤية دراسة للحركة.', en: 'Not convinced yet. I’d like to see a traffic study.' },
    ],
    heated: [
      { ar: 'قرار فوقي جديد! لم يسألنا أحد كالعادة!', en: 'Another decision from above! As usual, nobody asked us!' },
      { ar: 'يعاقبون الطلبة البعيدين ويسمونه «تطويراً». مهزلة!', en: 'They punish students who live far away and call it “progress”. What a farce!' },
      { ar: 'من كتب هذا المقترح لم يركب حافلة في حياته!', en: 'Whoever wrote this proposal has never taken a bus in their life!' },
      { ar: 'لن نسكت! هذا استهتار بوقتنا وكرامتنا!', en: 'We won’t stay quiet! This is contempt for our time and dignity!' },
    ],
  },
};
