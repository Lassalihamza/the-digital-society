import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Flame } from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import { FEED_SNIPPETS } from '../../../data/feedSnippets';
import { FEED_DEFAULTS, FEED_ROUNDS, runFeed } from '../../../engine/feed/model';
import type { BilingualText } from '../../../types/phenomenon';
import { prefersCalmMotion } from '../../../utils/motion';
import { LabSlider } from '../../labs/LabKit';
import { CHOICE_CLASS, ReadingFigure, ShareBar, Verdict } from './ReadingFigure';

const OPPOSE = 'var(--color-info)';
const SUPPORT = 'var(--viz-inactive-node)';

interface SamplePost {
  id: string;
  opposes: boolean;
  heated: boolean;
  minutes: number;
  reactions: number;
  text: BilingualText;
}

const POSTS: readonly SamplePost[] = [
  { id: 'a', opposes: false, heated: false, minutes: 3, reactions: 6, text: FEED_SNIPPETS.support.calm[0] },
  { id: 'b', opposes: true, heated: false, minutes: 9, reactions: 11, text: FEED_SNIPPETS.oppose.calm[0] },
  { id: 'c', opposes: false, heated: false, minutes: 16, reactions: 8, text: FEED_SNIPPETS.support.calm[1] },
  { id: 'd', opposes: true, heated: true, minutes: 41, reactions: 212, text: FEED_SNIPPETS.oppose.heated[0] },
  { id: 'e', opposes: false, heated: false, minutes: 58, reactions: 14, text: FEED_SNIPPETS.support.calm[3] },
  { id: 'f', opposes: true, heated: true, minutes: 77, reactions: 168, text: FEED_SNIPPETS.oppose.heated[2] },
];
const SCREEN = 3;

type Sort = 'newest' | 'reactions' | 'calm';
const SORTS: Record<Sort, (a: SamplePost, b: SamplePost) => number> = {
  newest: (a, b) => a.minutes - b.minutes,
  reactions: (a, b) => b.reactions - a.reactions,
  calm: (a, b) => Number(a.heated) - Number(b.heated) || b.reactions - a.reactions,
};

/** One set of posts, three rules: the reader is the algorithm. */
export function SortTheFeed() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [sort, setSort] = useState<Sort>('newest');
  const [tried, setTried] = useState<ReadonlySet<Sort>>(() => new Set(['newest']));
  const listRef = useRef<HTMLOListElement | null>(null);
  const topsRef = useRef(new Map<string, number>());
  const ordered = useMemo(() => [...POSTS].sort(SORTS[sort]), [sort]);
  const opposeOnScreen = ordered.slice(0, SCREEN).filter((p) => p.opposes).length;

  // Slide each post from where it was to where the new rule puts it.
  useLayoutEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>('[data-post]') ?? [];
    for (const item of items) {
      const id = item.dataset.post as string;
      const previous = topsRef.current.get(id);
      const top = item.offsetTop;
      topsRef.current.set(id, top);
      if (previous !== undefined && previous !== top && !prefersCalmMotion()) {
        item.animate(
          [{ transform: `translateY(${previous - top}px)` }, { transform: 'none' }],
          { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      }
    }
  }, [ordered]);

  const labels: Record<Sort, string> = isRtl
    ? { newest: 'الأحدث', reactions: 'الأكثر تفاعلاً', calm: 'الأهدأ نبرة' }
    : { newest: 'Newest', reactions: 'Most reactions', calm: 'Calmest tone' };

  return (
    <ReadingFigure
      id="curation/sort"
      title={isRtl ? 'كن أنت الخوارزمية' : 'Be the algorithm'}
      prompt={
        isRtl
          ? 'ستة منشورات ثابتة، نصفها معارض. غيّر قاعدة الترتيب وراقب ما يبقى فوق خط الشاشة.'
          : 'Six fixed posts, half of them opposed. Change the sorting rule and watch what stays above the fold.'
      }
      source={isRtl ? 'منشورات وأرقام مخترعة عن مقترح جامعي.' : 'Invented posts and counts about a campus proposal.'}
      done={tried.size === 3}
    >
      <div role="group" aria-label={isRtl ? 'قاعدة الترتيب' : 'Sorting rule'} className="grid grid-cols-3 gap-2">
        {(Object.keys(SORTS) as Sort[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={sort === key}
            onClick={() => {
              setSort(key);
              setTried((prev) => new Set(prev).add(key));
            }}
            className={`${CHOICE_CLASS} px-2 text-[14px]`}
          >
            {labels[key]}
          </button>
        ))}
      </div>
      <ol ref={listRef} className="relative mt-4 space-y-2">
        {ordered.flatMap((post, i) => [
          <li
            key={post.id}
            data-post={post.id}
            className={`relative rounded-[6px] border border-[var(--color-border)] border-s-4 bg-[var(--color-bg-paper)] px-3.5 py-2.5 ${i >= SCREEN ? 'opacity-50' : ''}`}
            style={{ borderInlineStartColor: post.opposes ? OPPOSE : SUPPORT }}
          >
            <p className="text-[15px] leading-[1.55] text-[var(--color-text-primary)]">{post.text[language]}</p>
            <p className="mt-1 flex items-center gap-3 text-[13px] text-[var(--color-text-secondary)]">
              <span className="font-semibold" style={{ color: post.opposes ? OPPOSE : undefined }}>
                {post.opposes ? (isRtl ? 'معارض' : 'Opposes') : isRtl ? 'مؤيد' : 'Supports'}
              </span>
              <span>{isRtl ? `قبل ${post.minutes} د` : `${post.minutes} min`}</span>
              <span className="inline-flex items-center gap-1">
                <Flame size={13} aria-hidden="true" />
                <bdi>{post.reactions}</bdi>
              </span>
            </p>
          </li>,
          ...(i === SCREEN - 1
            ? [
                <li key="fold" className="flex items-center gap-3 py-1 text-[13px] text-[var(--color-text-muted)]">
                  <span className="h-px flex-1 border-t-2 border-dashed border-[var(--color-border)]" />
                  {isRtl ? 'نهاية الشاشة الأولى' : 'End of the first screen'}
                  <span className="h-px flex-1 border-t-2 border-dashed border-[var(--color-border)]" />
                </li>,
              ]
            : []),
        ])}
      </ol>
      <Verdict>
        {isRtl
          ? `على الشاشة الأولى: ${opposeOnScreen} من ${SCREEN} معارضون. في المجموعة كلها: 3 من 6. `
          : `On the first screen, ${opposeOnScreen} of ${SCREEN} oppose. In the whole set, 3 of 6 do. `}
        {tried.size === 3 &&
          (isRtl
            ? 'لا توجد قاعدة محايدة؛ كل واحدة منها تجيب عن سؤال مختلف.'
            : 'There is no neutral rule here; each one answers a different question.')}
      </Verdict>
    </ReadingFigure>
  );
}

type Value = 'conflict' | 'useful' | 'human' | 'money';
const VALUE_NAMES: Record<Value, BilingualText> = {
  conflict: { ar: 'صراع', en: 'conflict' },
  useful: { ar: 'خدمة', en: 'usefulness' },
  human: { ar: 'إنسان', en: 'human interest' },
  money: { ar: 'اقتصاد', en: 'economy' },
};
const WIRE: readonly { value: Value; text: BilingualText }[] = [
  { value: 'conflict', text: { ar: 'مشادة في مجلس المدينة توقف الجلسة', en: 'Shouting match halts city council session' } },
  { value: 'useful', text: { ar: 'تغيير مواعيد العيادة الجامعية ابتداءً من الأحد', en: 'Campus clinic changes its hours from Sunday' } },
  { value: 'human', text: { ar: 'بائع كتب يفتح مكتبته مجاناً كل خميس', en: 'Bookseller opens his shop for free every Thursday' } },
  { value: 'money', text: { ar: 'إيجارات الطلبة ترتفع للسنة الثالثة', en: 'Student rents rise for a third year' } },
  { value: 'conflict', text: { ar: 'اتحادان طلابيان يتبادلان الاتهامات', en: 'Two student unions trade accusations' } },
  { value: 'useful', text: { ar: 'تسجيل المنح يُغلق بعد خمسة أيام', en: 'Scholarship registration closes in five days' } },
  { value: 'human', text: { ar: 'جدّة تحصل على إجازتها في السبعين', en: 'Grandmother earns her degree at seventy' } },
];
const SLOTS = 3;

/** White's gatekeeper study from the inside: three slots, seven stories. */
export function GatekeeperDesk() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [picked, setPicked] = useState<readonly number[]>([]);
  const [published, setPublished] = useState(false);
  const values = [...new Set(picked.map((i) => WIRE[i].value))];
  const missing = (Object.keys(VALUE_NAMES) as Value[]).filter((v) => !values.includes(v));
  const list = (items: readonly Value[]) => items.map((v) => VALUE_NAMES[v][language]).join(isRtl ? '، ' : ', ');

  return (
    <ReadingFigure
      id="curation/gatekeeper"
      title={isRtl ? 'ثلاث مساحات، وسبعة أخبار' : 'Three slots, seven stories'}
      prompt={isRtl ? 'أنت محرر البرقيات الليلة. ما الذي سيراه قراؤك غداً؟' : 'You are the wire editor tonight. What will your readers see tomorrow?'}
      source={isRtl ? 'عناوين مخترعة. الفكرة من دراسة وايت (1950) لاختيارات محرر واحد.' : 'Invented headlines. The idea is White’s (1950) study of one editor’s choices.'}
      done={published}
    >
      <ul className="space-y-2">
        {WIRE.map((story, i) => {
          const on = picked.includes(i);
          return (
            <li key={story.text.en}>
              <button
                type="button"
                aria-pressed={on}
                disabled={published || (!on && picked.length === SLOTS)}
                onClick={() => setPicked((prev) => (on ? prev.filter((k) => k !== i) : [...prev, i]))}
                className={`${CHOICE_CLASS} flex w-full items-center gap-3 text-start ${
                  published && !on ? 'line-through decoration-[var(--color-error)] decoration-2' : ''
                } ${published && on ? 'disabled:opacity-100' : ''}`}
              >
                <span aria-hidden="true" className="tds-font-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-[13px]">
                  {on ? picked.indexOf(i) + 1 : ''}
                </span>
                {story.text[language]}
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        disabled={picked.length < SLOTS}
        onClick={() => {
          if (published) setPicked([]);
          setPublished(!published);
        }}
        className="tds-btn-primary mt-4 w-full sm:w-auto"
      >
        {published
          ? isRtl ? 'عدد جديد' : 'New edition'
          : isRtl ? `انشر (${picked.length}/${SLOTS})` : `Publish (${picked.length}/${SLOTS})`}
      </button>
      <Verdict>
        {published
          ? isRtl
            ? `معاييرك هذه الليلة: ${list(values)}. ${missing.length > 0 ? `وغاب عن الصفحة: ${list(missing)}. ` : ''}لن يعرف القارئ أن أربعة أخبار حُذفت. وأنت على الأقل تستطيع أن تشرح لماذا.`
            : `Your criteria tonight: ${list(values)}. ${missing.length > 0 ? `Missing from the page: ${list(missing)}. ` : ''}Readers will never know four stories were dropped. You, at least, could explain why.`
          : isRtl
            ? 'لا يوجد اختيار صحيح. لكن هناك معيار وراء كل اختيار.'
            : 'There is no right answer. There is a criterion behind every one.'}
      </Verdict>
    </ReadingFigure>
  );
}

/** One dial from "newest first" to "whatever gets reactions". */
export function EngagementDial() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [weight, setWeight] = useState(0);
  const run = useMemo(() => runFeed({ ...FEED_DEFAULTS, rankPct: weight }), [weight]);
  const last = run.rounds[FEED_ROUNDS - 1];
  const seen = last.rankedSummary;

  return (
    <ReadingFigure
      id="curation/dial"
      title={isRtl ? 'ارفع وزن التفاعل' : 'Turn up the weight of engagement'}
      prompt={
        isRtl
          ? 'المربعات هي المنشورات العشرة الأولى في الخلاصة. الأزرق معارض، واللهب نبرة حادة.'
          : 'The tiles are the first ten posts in the feed. Blue ones oppose; a flame marks a heated tone.'
      }
      source={
        isRtl
          ? 'نموذج المختبر: 400 شخص يعارض 30% منهم، ونفترض أن المعارضين أكثر حدة. النسب متوسط 30 دورة.'
          : 'The lab’s model: 400 people, 30% opposed, and we assume opponents are more heated. Shares are averaged over 30 rounds.'
      }
      done={weight >= 80}
    >
      <ol className="grid grid-cols-5 gap-2 sm:grid-cols-10" aria-label={isRtl ? 'المنشورات العشرة الأولى' : 'First ten posts'}>
        {last.ranked.map((post, i) => (
          <li
            key={`${i}-${post.opposes}-${post.heated}`}
            aria-label={`${post.opposes ? (isRtl ? 'معارض' : 'opposes') : isRtl ? 'مؤيد' : 'supports'}${post.heated ? (isRtl ? '، حاد' : ', heated') : ''}`}
            className="tds-pop flex aspect-square items-center justify-center rounded-[6px]"
            style={{ backgroundColor: post.opposes ? OPPOSE : 'var(--color-surface-muted)', color: post.opposes ? 'var(--color-surface)' : 'var(--color-text-secondary)' }}
          >
            {post.heated && <Flame size={22} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="mt-4">
        <LabSlider
          label={isRtl ? 'وزن التفاعل مقابل الحداثة' : 'Weight of engagement over recency'}
          value={weight}
          min={0}
          max={100}
          step={10}
          onChange={setWeight}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <ShareBar label={isRtl ? 'المعارضون في المجتمع' : 'Opponents in the community'} value={run.trueOpposePct} color={SUPPORT} />
        <ShareBar label={isRtl ? 'المعارضون في خلاصتك' : 'Opponents in your feed'} value={seen.opposeSeenPct} color={OPPOSE} />
      </div>
      <Verdict>
        {weight >= 80
          ? isRtl
            ? 'لم تفضّل القاعدة المعارضين؛ فضّلت ما يثير ردّ فعل. والنتيجة صورة أخرى للمجتمع نفسه.'
            : 'The rule never favoured opponents; it favoured whatever draws a reaction. The result is a different picture of the same community.'
          : isRtl
            ? 'ارفعه إلى 80% أو أكثر وراقب من يصعد.'
            : 'Take it to 80% or more and watch who rises.'}
      </Verdict>
    </ReadingFigure>
  );
}

const OUTCOMES: readonly { id: string; changed: boolean; text: BilingualText }[] = [
  { id: 'seen', changed: true, text: { ar: 'ما ظهر لهم في الخلاصة', en: 'What showed up in their feed' } },
  { id: 'polar', changed: false, text: { ar: 'مستوى الاستقطاب', en: 'How polarised they were' } },
  { id: 'attitude', changed: false, text: { ar: 'مواقفهم السياسية', en: 'Their political attitudes' } },
];

/** Predict a field experiment before reading its result. */
export function ExposureOrEffect() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [guesses, setGuesses] = useState<Readonly<Record<string, boolean>>>({});
  const complete = OUTCOMES.every((o) => o.id in guesses);
  const score = OUTCOMES.filter((o) => guesses[o.id] === o.changed).length;

  return (
    <ReadingFigure
      id="curation/exposure"
      title={isRtl ? 'توقّع نتيجة التجربة' : 'Predict the experiment'}
      prompt={
        isRtl
          ? 'استُبدلت خلاصة المستخدمين المرتّبة بخلاصة زمنية لثلاثة أشهر أثناء انتخابات. ما الذي تغيّر بوضوح؟'
          : 'For three months during an election, users’ ranked feeds were swapped for chronological ones. What clearly changed?'
      }
      source={isRtl ? 'النتائج من Guess وزملائه (2023)، كما يلخّصها هذا القسم.' : 'Results from Guess et al. (2023), as summarised in this section.'}
      done={complete}
    >
      <ul className="divide-y divide-[var(--color-divider)] border-y border-[var(--color-divider)]">
        {OUTCOMES.map((outcome) => {
          const answered = outcome.id in guesses;
          const right = guesses[outcome.id] === outcome.changed;
          return (
            <li key={outcome.id} className="flex flex-col gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[16px] font-medium text-[var(--color-text-primary)]">{outcome.text[language]}</span>
              {answered ? (
                <span className="tds-pop inline-flex min-h-12 items-center text-[15px] font-semibold" style={{ color: outcome.changed ? 'var(--color-primary)' : 'var(--color-info)' }}>
                  {outcome.changed
                    ? isRtl ? 'تغيّر بوضوح' : 'Clearly changed'
                    : isRtl ? 'لا تغيّر ذا دلالة' : 'No significant change'}
                  <span className="ms-2 font-normal text-[var(--color-text-secondary)]">
                    {right ? (isRtl ? '· كما توقعت' : '· as you guessed') : isRtl ? '· بخلاف توقعك' : '· not what you guessed'}
                  </span>
                </span>
              ) : (
                <span className="grid grid-cols-2 gap-2">
                  {[true, false].map((changed) => (
                    <button
                      key={String(changed)}
                      type="button"
                      onClick={() => setGuesses((prev) => ({ ...prev, [outcome.id]: changed }))}
                      className={CHOICE_CLASS}
                    >
                      {changed ? (isRtl ? 'تغيّر' : 'Changed') : isRtl ? 'لم يتغيّر' : 'Did not'}
                    </button>
                  ))}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <Verdict>
        {complete
          ? isRtl
            ? `توقعت ${score} من 3. تغيير ما نراه أسهل بكثير من إثبات أنه غيّر ما نعتقده. والدراسة عن ثلاثة أشهر وبلد واحد، فلا تعمّمها أكثر مما تحتمل.`
            : `You called ${score} of 3. Changing what people see is far easier than showing it changed what they believe. And this is three months in one country, so do not stretch it further than that.`
          : isRtl
            ? 'ثلاثة توقعات سريعة، ثم اقرأ النتيجة.'
            : 'Three quick calls, then read the result.'}
      </Verdict>
    </ReadingFigure>
  );
}
