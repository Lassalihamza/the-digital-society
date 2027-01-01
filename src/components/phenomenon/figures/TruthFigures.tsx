import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { Repeat2 } from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import { TRUTH_DEFAULTS, TRUTH_MAX_REPETITIONS, runTruthModel } from '../../../engine/truth/model';
import { AnimatedNumber } from '../../common/AnimatedNumber';
import { LabSlider } from '../../labs/LabKit';
import { CHOICE_CLASS, ReadingFigure, ShareBar, Verdict } from './ReadingFigure';

const OCHRE = 'var(--color-ochre)';
const MODEL_NOTE = {
  ar: 'الأرقام من نموذج المختبر بإعداداته الافتراضية. شكل المنحنى مستند إلى الأدبيات، ومعاملاته توضيحية.',
  en: 'Numbers come from the lab’s model at its default settings. The curve’s shape follows the literature; its coefficients are illustrative.',
};

/** Same claim, again and again: each tap adds familiarity and no evidence. */
export function RepeatCard() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const curve = useMemo(() => runTruthModel(TRUTH_DEFAULTS).curve, []);
  const [seen, setSeen] = useState(0);
  const maxed = seen === TRUTH_MAX_REPETITIONS;
  const gain = seen > 0 ? curve[seen] - curve[seen - 1] : 0;
  const pile = Math.min(seen, 6);

  return (
    <ReadingFigure
      id="truth/repeat"
      title={isRtl ? 'اضغط لتراها مرة أخرى' : 'Tap to see it again'}
      prompt={
        isRtl
          ? 'الإشاعة نفسها، بلا دليل جديد. راقب ما يفعله كل لقاء بتقدير صدقها.'
          : 'The same rumour, with no new evidence. Watch what each encounter does to its perceived truth.'
      }
      source={MODEL_NOTE[language]}
      done={seen >= 4}
    >
      <div className="grid items-center gap-6 md:grid-cols-2">
        <button
          type="button"
          disabled={maxed}
          onClick={() => setSeen((n) => n + 1)}
          className="group relative mx-auto block h-[176px] w-full max-w-[330px] cursor-pointer text-start disabled:cursor-default"
        >
          {Array.from({ length: pile + 1 }, (_, i) => {
            const depth = pile - i;
            return (
              <span
                key={seen - depth}
                className={`absolute inset-x-5 top-9 block rounded-[10px] border border-[var(--color-border)] bg-[var(--color-bg-paper)] p-4 shadow-[var(--shadow-card)] transition-transform duration-300 group-active:scale-[0.98] ${
                  depth === 0 && seen > 0 ? 'tds-pop' : ''
                }`}
                style={{ rotate: `${depth === 0 ? 0 : (depth % 2 ? 1 : -1) * (1.5 + depth)}deg`, translate: `0 ${-depth * 4}px` }}
                aria-hidden={depth > 0}
              >
                <span className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-full" style={{ backgroundColor: OCHRE }} />
                  <span className="text-[13px] text-[var(--color-text-secondary)]">
                    {isRtl ? 'منشور في خلاصتك' : 'A post in your feed'}
                  </span>
                </span>
                <span className="mt-2.5 block text-[16px] font-medium leading-[1.55] text-[var(--color-text-primary)]">
                  {isRtl ? '«الحافلة 12 ستتوقف نهائياً الشهر المقبل.»' : '“Bus 12 stops running for good next month.”'}
                </span>
              </span>
            );
          })}
        </button>
        <div>
          <ShareBar label={isRtl ? 'الصدق المُدرَك' : 'Perceived truth'} value={curve[seen]} color={OCHRE} />
          <ol className="mt-3 flex h-11 items-end gap-1" aria-hidden="true" dir="ltr">
            {curve.slice(1).map((value, i) => (
              <li
                key={i}
                className="flex-1 rounded-t-[2px] transition-[height] duration-300"
                style={{
                  height: i < seen ? `${((value - curve[i]) / (curve[1] - curve[0])) * 100}%` : 2,
                  backgroundColor: i < seen ? OCHRE : 'var(--color-border)',
                }}
              />
            ))}
          </ol>
          <p className="mt-1.5 text-[13px] text-[var(--color-text-muted)]">
            {isRtl ? 'ما أضافه كل تكرار' : 'What each repetition added'}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              disabled={maxed}
              onClick={() => setSeen((n) => n + 1)}
              className="tds-btn-primary flex-1"
            >
              <Repeat2 size={18} aria-hidden="true" />
              {isRtl ? 'مرة أخرى' : 'Again'}
              <bdi dir="ltr" className="tds-font-mono">{seen}</bdi>
            </button>
            {seen > 0 && (
              <button type="button" onClick={() => setSeen(0)} className="min-h-12 cursor-pointer px-2 text-[14px] font-medium underline underline-offset-4">
                {isRtl ? 'انسَها' : 'Forget it'}
              </button>
            )}
          </div>
        </div>
      </div>
      <Verdict>
        {seen === 0 ? (
          isRtl ? 'لم ترها بعد.' : 'You have not met it yet.'
        ) : (
          <>
            {isRtl ? 'هذا اللقاء أضاف ' : 'This encounter added '}
            <AnimatedNumber value={gain} decimals={1} prefix="+" />
            {isRtl ? ' نقطة. ' : ' points. '}
            {seen >= 4
              ? isRtl
                ? 'الزيادات تصغر، لكنها لا تختفي. وما زلت لا تعرف شيئاً جديداً عن الحافلة.'
                : 'The gains shrink but never vanish. And you still know nothing new about the bus.'
              : isRtl
                ? 'والأدلة الجديدة: صفر.'
                : 'New evidence: none.'}
          </>
        )}
      </Verdict>
    </ReadingFigure>
  );
}

/** Two true sentences, one hard to read: feel fluency before reading about it. */
export function FluencyPair() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [pick, setPick] = useState<'clear' | 'faint' | null>(null);
  const [clarity, setClarity] = useState(0);
  const mix = pick ? 24 + clarity * 0.76 : 24;
  const options = [
    { id: 'clear' as const, text: isRtl ? 'أوسورنو مدينة في تشيلي.' : 'Osorno is a city in Chile.', mix: 100 },
    { id: 'faint' as const, text: isRtl ? 'إسبيرغ مدينة في الدنمارك.' : 'Esbjerg is a city in Denmark.', mix },
  ];

  return (
    <ReadingFigure
      id="truth/fluency"
      title={isRtl ? 'أيّهما تبدو أصدق؟' : 'Which one feels truer?'}
      prompt={
        isRtl ? 'لا تبحث عن الإجابة. اضغط الجملة التي تميل إلى تصديقها.' : 'Do not look it up. Tap the sentence you lean towards believing.'
      }
      source={
        isRtl
          ? 'عرض توضيحي لفكرة Reber وSchwarz (1999)، وليس إعادة للتجربة. الجملة الباهتة صعبة القراءة عمداً.'
          : 'A demonstration of the idea in Reber & Schwarz (1999), not a replication. The faint sentence is hard to read on purpose.'
      }
      done={pick !== null}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={pick === option.id}
            onClick={() => setPick(option.id)}
            className={`${CHOICE_CLASS} min-h-[92px] text-[18px] aria-pressed:text-inherit`}
          >
            <span style={{ color: `color-mix(in srgb, var(--color-text-primary) ${option.mix}%, var(--color-bg-paper))` }}>
              {option.text}
            </span>
          </button>
        ))}
      </div>
      {pick && (
        <div className="mt-4">
          <LabSlider
            label={isRtl ? 'وضوح الجملة الثانية' : 'Clarity of the second sentence'}
            value={clarity}
            min={0}
            max={100}
            step={5}
            onChange={setClarity}
          />
        </div>
      )}
      <Verdict>
        {pick === null
          ? isRtl
            ? 'إحداهما تحتاج جهداً أكبر لقراءتها. انتبه إلى ما يفعله ذلك الجهد.'
            : 'One of them takes more effort to read. Notice what that effort does.'
          : pick === 'clear'
            ? isRtl
              ? 'كلتاهما صحيحة. في الدراسة، حُكم على الجمل الأسهل قراءةً بأنها صحيحة أكثر من غيرها. ارفع الوضوح وانظر هل يتغيّر إحساسك بالثانية.'
              : 'Both are true. In the study, easier-to-read statements were judged true more often. Raise the clarity and see whether the second one starts to feel different.'
            : isRtl
              ? 'كلتاهما صحيحة، واخترت الأصعب قراءة. الأثر متوسط على مجموعة، وليس قانوناً يحكم كل اختيار.'
              : 'Both are true, and you picked the harder one. The effect is an average over many people, not a law about every choice.'}
      </Verdict>
    </ReadingFigure>
  );
}

const W = 340;
const H = 210;
const PAD = 26;
const Y_MIN = 35;
const Y_MAX = 85;
const xOf = (n: number) => PAD + (n / TRUTH_MAX_REPETITIONS) * (W - PAD - 10);
const yOf = (v: number) => H - PAD - ((v - Y_MIN) / (Y_MAX - Y_MIN)) * (H - PAD - 10);
const pathOf = (values: readonly (number | null)[]) =>
  values
    .flatMap((v, n) => (v === null ? [] : [`${xOf(n).toFixed(1)},${yOf(v).toFixed(1)}`]))
    .join(' ');

/** Draw your expectation with a finger, then lay the model's curve over it. */
export function DrawTheCurve() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const curve = useMemo(() => runTruthModel(TRUTH_DEFAULTS).curve, []);
  const start = curve[0];
  const blank = useMemo<(number | null)[]>(
    () => Array.from({ length: TRUTH_MAX_REPETITIONS + 1 }, (_, n) => (n === 0 ? start : null)),
    [start],
  );
  const [drawn, setDrawn] = useState(blank);
  const [revealed, setRevealed] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const lastRef = useRef<{ n: number; v: number } | null>(null);
  const complete = drawn.every((v) => v !== null);

  const drawAt = (event: PointerEvent<SVGSVGElement>) => {
    const box = svgRef.current?.getBoundingClientRect();
    if (!box) return;
    const px = ((event.clientX - box.left) / box.width) * W;
    const py = ((event.clientY - box.top) / box.height) * H;
    // Clamped, so a swipe that overshoots the edge still finishes the line.
    const column = Math.round(((px - PAD) / (W - PAD - 10)) * TRUTH_MAX_REPETITIONS);
    const n = Math.min(TRUTH_MAX_REPETITIONS, Math.max(1, column));
    const v = Y_MIN + ((H - PAD - py) / (H - PAD - 10)) * (Y_MAX - Y_MIN);
    const value = Math.min(Y_MAX, Math.max(Y_MIN, v));
    const last = lastRef.current ?? { n, v: value };
    lastRef.current = { n, v: value };
    setDrawn((prev) => {
      const next = [...prev];
      // A fast swipe skips columns, so fill the ones in between.
      const span = Math.abs(n - last.n) || 1;
      for (let k = 0; k <= span; k += 1) {
        const at = Math.round(last.n + ((n - last.n) * k) / span);
        next[at] = last.v + ((value - last.v) * k) / span;
      }
      return next;
    });
  };

  const end = curve[TRUTH_MAX_REPETITIONS];
  const shapes = [
    {
      id: 'steady',
      label: isRtl ? 'صعود ثابت' : 'Steady climb',
      at: (t: number) => start + (end - start) * t,
    },
    {
      id: 'early',
      label: isRtl ? 'قفزة ثم تباطؤ' : 'Jump, then slow',
      at: (t: number) => start + (end - start) * Math.sqrt(t),
    },
    {
      id: 'late',
      label: isRtl ? 'هدوء ثم انفجار' : 'Quiet, then a surge',
      at: (t: number) => start + (end - start) * t ** 3,
    },
  ];
  const firstHalf =
    drawn[6] !== null && drawn[12] !== null && drawn[12] - start > 2
      ? (drawn[6] - start) / (drawn[12] - start)
      : null;

  return (
    <ReadingFigure
      id="truth/draw"
      title={isRtl ? 'ارسم ما تتوقعه' : 'Draw what you expect'}
      prompt={
        isRtl
          ? 'كيف يتغيّر الصدق المُدرَك كلما تكرر الادعاء؟ ارسم الخط بإصبعك من النقطة، أو اختر شكلاً جاهزاً.'
          : 'How does perceived truth change as a claim repeats? Draw the line from the dot with your finger, or pick a ready-made shape.'
      }
      source={MODEL_NOTE[language]}
      done={revealed}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        direction="ltr"
        className={`block w-full touch-pan-y select-none rounded-[6px] bg-[var(--color-bg-paper)] ${revealed ? '' : 'cursor-crosshair'}`}
        role="img"
        aria-label={
          isRtl
            ? 'رسم بياني: عدد مرات التكرار أفقياً من 0 إلى 12، والصدق المُدرَك عمودياً'
            : 'Chart: repetitions from 0 to 12 across, perceived truth upwards'
        }
        onPointerDown={(event) => {
          if (revealed) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          lastRef.current = null;
          drawAt(event);
        }}
        onPointerMove={(event) => {
          if (!revealed && event.buttons > 0) drawAt(event);
        }}
      >
        {[40, 60, 80].map((v) => (
          <g key={v}>
            <line x1={PAD} x2={W - 10} y1={yOf(v)} y2={yOf(v)} stroke="var(--color-divider)" />
            <text x={PAD - 4} y={yOf(v) + 4} textAnchor="end" fontSize={11} fill="var(--color-text-muted)">
              {v}
            </text>
          </g>
        ))}
        {[0, 3, 6, 9, 12].map((n) => (
          <text key={n} x={xOf(n)} y={H - 8} textAnchor="middle" fontSize={11} fill="var(--color-text-muted)">
            {n}
          </text>
        ))}
        <polyline points={pathOf(drawn)} fill="none" stroke="var(--color-text-primary)" strokeWidth={3} strokeDasharray={revealed ? '5 5' : undefined} strokeLinecap="round" strokeLinejoin="round" />
        {revealed && (
          <polyline points={pathOf(curve)} fill="none" stroke={OCHRE} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
        )}
        <circle cx={xOf(0)} cy={yOf(start)} r={6} fill={OCHRE} />
        {!complete && (
          <text x={W / 2 + 20} y={40} textAnchor="middle" fontSize={14} direction={isRtl ? 'rtl' : 'ltr'} fill="var(--color-text-secondary)">
            {isRtl ? 'ارسم حتى الحافة الأخرى' : 'Draw all the way across'}
          </text>
        )}
      </svg>
      {!revealed && (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {shapes.map((shape) => (
            <button
              key={shape.id}
              type="button"
              onClick={() => setDrawn(blank.map((_, n) => shape.at(n / TRUTH_MAX_REPETITIONS)))}
              className={`${CHOICE_CLASS} px-2 text-[14px]`}
            >
              {shape.label}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        disabled={!complete}
        onClick={() => {
          if (revealed) setDrawn(blank);
          setRevealed(!revealed);
        }}
        className="tds-btn-primary mt-3 w-full sm:w-auto"
      >
        {revealed ? (isRtl ? 'ارسم من جديد' : 'Draw again') : isRtl ? 'قارن بالنموذج' : 'Compare with the model'}
      </button>
      <Verdict>
        {!revealed
          ? isRtl
            ? 'خطّك سيبقى ظاهراً بعد المقارنة.'
            : 'Your line will stay visible after the comparison.'
          : firstHalf !== null && firstHalf >= 0.58
            ? isRtl
              ? 'توقعت الشكل: القفزة الأكبر مبكرة، ثم يتباطأ الصعود. لهذا يهم اللقاء الثاني أكثر من العاشر.'
              : 'You saw the shape coming: the big jump is early, then the climb slows. That is why the second encounter matters more than the tenth.'
            : isRtl
              ? 'معظم الارتفاع يحدث مبكراً، لا بالتدريج ولا في النهاية. الضرر الأكبر يقع قبل أن تبدو الرسالة «متكررة».'
              : 'Most of the rise happens early, not evenly and not at the end. The bulk of the work is done before a message feels “repetitive”.'}
      </Verdict>
    </ReadingFigure>
  );
}

const CLAIM_POSTS = [
  { same: true, ar: 'سمعت أن الحافلة 12 ستُلغى الشهر المقبل.', en: 'Heard they’re cancelling bus 12 next month.', who: { ar: 'زميل', en: 'Classmate' } },
  { same: false, ar: 'مقهى جديد قرب المحطة، قهوته جيدة.', en: 'New café by the station, good coffee.', who: { ar: 'جار', en: 'Neighbour' } },
  { same: true, ar: 'وداعاً يا 12، سنشتاق حتى إلى تأخيرك.', en: 'Farewell 12, we’ll miss even your delays.', who: { ar: 'صفحة ساخرة', en: 'Humour page' } },
  { same: true, ar: 'هل نحن مستعدون لمدينة بلا خط 12؟', en: 'Are we ready for a city without line 12?', who: { ar: 'صفحة أخبار', en: 'News page' } },
  { same: false, ar: 'نُشر جدول امتحانات نهاية الفصل.', en: 'The end-of-term exam schedule is out.', who: { ar: 'القسم', en: 'Department' } },
  { same: true, ar: 'كيف ستصل إلى الجامعة بعد توقف الـ12؟', en: 'How will you get to campus once the 12 stops?', who: { ar: 'استطلاع', en: 'Poll' } },
] as const;

/** Repetition in the wild rarely looks like repetition. */
export function SameClaimHunt() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [marked, setMarked] = useState<ReadonlySet<number>>(() => new Set());
  const [checked, setChecked] = useState(false);
  const total = CLAIM_POSTS.filter((p) => p.same).length;
  const found = CLAIM_POSTS.filter((p, i) => p.same && marked.has(i)).length;

  return (
    <ReadingFigure
      id="truth/same-claim"
      title={isRtl ? 'كم مرة صادفت الادعاء نفسه؟' : 'How many times did you meet the same claim?'}
      prompt={isRtl ? 'اضغط كل منشور يحمل الإشاعة ذاتها، مهما تغيّر شكلها.' : 'Tap every post that carries the same rumour, whatever it is dressed as.'}
      source={isRtl ? 'منشورات مخترعة لهذا التمرين.' : 'Posts invented for this exercise.'}
      done={checked}
    >
      <ul className="mx-auto max-w-[440px] divide-y divide-[var(--color-divider)] overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-bg-paper)]">
        {CLAIM_POSTS.map((post, i) => {
          const on = marked.has(i);
          const reveal = checked && post.same;
          return (
            <li key={post.en}>
              <button
                type="button"
                aria-pressed={on}
                disabled={checked}
                onClick={() =>
                  setMarked((prev) => {
                    const next = new Set(prev);
                    if (!next.delete(i)) next.add(i);
                    return next;
                  })
                }
                className={`flex min-h-[62px] w-full cursor-pointer items-center gap-3 px-3.5 py-2 text-start transition-colors disabled:cursor-default ${
                  on || reveal ? 'bg-[var(--color-primary-soft)]' : ''
                } ${checked && !post.same ? 'opacity-45' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[15px] font-bold"
                  style={{
                    borderColor: on || reveal ? OCHRE : 'var(--color-border)',
                    backgroundColor: on ? OCHRE : 'transparent',
                    color: 'var(--color-surface)',
                  }}
                >
                  {on ? '✓' : ''}
                </span>
                <span>
                  <span className="block text-[13px] text-[var(--color-text-secondary)]">{post.who[language]}</span>
                  <span className="block text-[15px] leading-[1.5] text-[var(--color-text-primary)]">{post[language]}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {!checked && (
        <button type="button" disabled={marked.size === 0} onClick={() => setChecked(true)} className="tds-btn-primary mt-4 w-full sm:w-auto">
          {isRtl ? `هذه كلها (${marked.size})` : `That’s all of them (${marked.size})`}
        </button>
      )}
      <Verdict>
        {checked
          ? isRtl
            ? `وجدت ${found} من ${total}. خبر ونكتة وسؤال واستطلاع: أربعة لقاءات مع ادعاء واحد، ولا دليل واحداً بينها. النكتة والسؤال يكرران الادعاء أيضاً.`
            : `You found ${found} of ${total}. Gossip, a joke, a headline, a poll: four encounters with one claim and not one piece of evidence. Jokes and questions repeat a claim too.`
          : isRtl
            ? 'انتبه: بعضها لا يبدو خبراً أصلاً.'
            : 'Careful: some of them do not look like news at all.'}
      </Verdict>
    </ReadingFigure>
  );
}

/** What weakens the effect: a pause to ask, and time. */
export function PauseAndAsk() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [checkPct, setCheckPct] = useState(0);
  const [delayDays, setDelayDays] = useState(1);
  const run = useMemo(() => runTruthModel({ ...TRUTH_DEFAULTS, checkPct, delayDays }), [checkPct, delayDays]);
  const gap = run.repeatedPct - run.novelPct;

  return (
    <ReadingFigure
      id="truth/pause"
      title={isRtl ? 'حاول إغلاق الفجوة' : 'Try to close the gap'}
      prompt={
        isRtl
          ? 'الفرق بين الشريطين هو الأثر. قلّصه بسؤال «هل هذا دقيق؟» وبمرور الوقت.'
          : 'The difference between the bars is the effect. Shrink it with the question “is this accurate?” and with time.'
      }
      source={MODEL_NOTE[language]}
      done={gap <= 4}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <LabSlider
            label={isRtl ? 'قراء يتوقفون ويسألون' : 'Readers who stop and ask'}
            value={checkPct}
            min={0}
            max={100}
            step={5}
            onChange={setCheckPct}
          />
          <LabSlider
            label={isRtl ? 'أيام منذ آخر لقاء' : 'Days since the last encounter'}
            value={delayDays}
            min={0}
            max={30}
            format={String}
            onChange={setDelayDays}
          />
        </div>
        <div className="space-y-4">
          <ShareBar label={isRtl ? 'ادعاء جديد' : 'New claim'} value={run.novelPct} color="var(--viz-inactive-node)" />
          <ShareBar label={isRtl ? 'ادعاء مكرر ثلاث مرات' : 'Claim repeated three times'} value={run.repeatedPct} color={OCHRE} />
        </div>
      </div>
      <Verdict>
        {isRtl ? 'الفجوة الآن ' : 'The gap is now '}
        <AnimatedNumber value={gap} decimals={1} />
        {isRtl ? ' نقطة. ' : ' points. '}
        {gap <= 4
          ? isRtl
            ? 'تقلّصت كثيراً، لكنها لم تصل إلى الصفر. التوقف يُضعف الأثر ولا يمحوه.'
            : 'Much smaller, though not zero. Pausing weakens the effect; it does not erase it.'
          : isRtl
            ? 'هل تستطيع إنزالها إلى 4 أو أقل؟'
            : 'Can you get it down to 4 or less?'}
      </Verdict>
    </ReadingFigure>
  );
}
