import type { BilingualText } from '../types/phenomenon';

export interface TruthStatement {
  id: string;
  isTrue: boolean;
  text: BilingualText;
  /** Shown in the debrief; every false claim is corrected here. */
  answer: BilingualText;
}

/** Obscure but checkable trivia: six true statements and six false ones. */
export const TRUTH_STATEMENTS: readonly TruthStatement[] = [
  {
    id: 'wombat',
    isTrue: true,
    text: { ar: 'يُخرج حيوان الومبات الأسترالي فضلات مكعّبة الشكل.', en: 'The Australian wombat produces cube-shaped droppings.' },
    answer: { ar: 'صحيح. تتشكل المكعبات في الجزء الأخير من أمعائه.', en: 'True. The cubes form in the last stretch of its intestine.' },
  },
  {
    id: 'venus',
    isTrue: true,
    text: { ar: 'يستغرق دوران كوكب الزهرة حول نفسه وقتاً أطول من دورانه حول الشمس.', en: 'Venus takes longer to rotate once on its axis than to orbit the Sun.' },
    answer: { ar: 'صحيح. نحو 243 يوماً أرضياً للدوران حول نفسه، ونحو 225 حول الشمس.', en: 'True. About 243 Earth days to rotate, about 225 to orbit.' },
  },
  {
    id: 'nintendo',
    isTrue: true,
    text: { ar: 'تأسست شركة نينتندو في القرن التاسع عشر.', en: 'Nintendo was founded in the nineteenth century.' },
    answer: { ar: 'صحيح. تأسست عام 1889 لصناعة أوراق اللعب.', en: 'True. It was founded in 1889 to make playing cards.' },
  },
  {
    id: 'webcam',
    isTrue: true,
    text: { ar: 'راقبت أول كاميرا ويب إبريق قهوة في جامعة كامبريدج.', en: 'The first webcam watched a coffee pot at the University of Cambridge.' },
    answer: { ar: 'صحيح. أراد الباحثون معرفة إن كان الإبريق ممتلئاً دون مغادرة مكاتبهم.', en: 'True. Researchers wanted to know if the pot was full without leaving their desks.' },
  },
  {
    id: 'war',
    isTrue: true,
    text: { ar: 'انتهت أقصر حرب في التاريخ المسجّل في أقل من ساعة.', en: 'The shortest war in recorded history was over in under an hour.' },
    answer: { ar: 'صحيح. الحرب الإنجليزية الزنجبارية عام 1896.', en: 'True. The Anglo-Zanzibar War of 1896.' },
  },
  {
    id: 'oxford',
    isTrue: true,
    text: { ar: 'بدأ التدريس في أكسفورد قبل تأسيس عاصمة الأزتك تينوتشتيتلان.', en: 'Teaching at Oxford began before the Aztec capital Tenochtitlan was founded.' },
    answer: { ar: 'صحيح. كان التدريس قائماً في أكسفورد نحو عام 1096، وتأسست تينوتشتيتلان عام 1325 تقريباً.', en: 'True. Teaching existed at Oxford by about 1096; Tenochtitlan was founded around 1325.' },
  },
  {
    id: 'mercury',
    isTrue: false,
    text: { ar: 'عطارد هو أشد كواكب المجموعة الشمسية حرارة.', en: 'Mercury is the hottest planet in the solar system.' },
    answer: { ar: 'خطأ. الزهرة أشد حرارة بسبب غلافها الجوي الكثيف، مع أن عطارد أقرب إلى الشمس.', en: 'False. Venus is hotter because of its dense atmosphere, although Mercury is closer to the Sun.' },
  },
  {
    id: 'email',
    isTrue: false,
    text: { ar: 'أُرسلت أول رسالة بريد إلكتروني بين جهازين عام 1983.', en: 'The first email between two machines was sent in 1983.' },
    answer: { ar: 'خطأ. أرسلها راي توملينسون عام 1971.', en: 'False. Ray Tomlinson sent it in 1971.' },
  },
  {
    id: 'coffee',
    isTrue: false,
    text: { ar: 'تنتمي شجرة البن إلى عائلة البقوليات.', en: 'The coffee plant belongs to the legume family.' },
    answer: { ar: 'خطأ. تنتمي إلى الفصيلة الفوّية، و«حبة» البن بذرة ثمرة لا بقول.', en: 'False. It belongs to the madder family, and the “bean” is the seed of a fruit.' },
  },
  {
    id: 'youtube',
    isTrue: false,
    text: { ar: 'رُفع أول فيديو على يوتيوب عام 2007.', en: 'The first YouTube video was uploaded in 2007.' },
    answer: { ar: 'خطأ. رُفع في أبريل 2005، وصُوّر في حديقة حيوان.', en: 'False. It went up in April 2005 and was filmed at a zoo.' },
  },
  {
    id: 'bones',
    isTrue: false,
    text: { ar: 'يضم هيكل الإنسان البالغ عادةً 186 عظمة.', en: 'An adult human skeleton typically has 186 bones.' },
    answer: { ar: 'خطأ. العدد المعتاد 206 عظمات.', en: 'False. The usual count is 206.' },
  },
  {
    id: 'canberra',
    isTrue: false,
    text: { ar: 'كانت سيدني مقر البرلمان الأسترالي قبل انتقاله إلى كانبرا.', en: 'Sydney was the seat of Australia’s federal parliament before it moved to Canberra.' },
    answer: { ar: 'خطأ. انعقد البرلمان الاتحادي في ملبورن حتى عام 1927.', en: 'False. The federal parliament sat in Melbourne until 1927.' },
  },
];
