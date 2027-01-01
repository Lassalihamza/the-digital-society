import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import { correlatedCloud } from '../../../engine/reading';
import { SPIRAL_AGENTS, SPIRAL_DEFAULTS, SPIRAL_STEPS, runSpiral } from '../../../engine/spiral/model';
import { prefersCalmMotion } from '../../../utils/motion';
import { FigureShape, YouShape } from '../../common/Figure';
import { LabSlider } from '../../labs/LabKit';
import { CHOICE_CLASS, ReadingFigure, ShareBar, Verdict } from './ReadingFigure';

const VIEW_A = 'var(--color-primary)';
const VIEW_B = 'var(--color-info)';
const COLUMNS = 14;

/** The lab's default community as a crowd: scrub through time and watch voices drop out. */
export function SilenceScrubber() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const run = useMemo(() => runSpiral(SPIRAL_DEFAULTS), []);
  const order = useMemo(
    () =>
      Array.from({ length: SPIRAL_AGENTS }, (_, i) => i).sort(
        (a, b) => run.minority[b] - run.minority[a] || a - b,
      ),
    [run],
  );
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const atEnd = step === SPIRAL_STEPS;
  const now = run.series[step];

  useEffect(() => {
    if (!playing) return;
    if (atEnd) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((s) => s + 1), 110);
    return () => window.clearTimeout(timer);
  }, [playing, step, atEnd]);

  const handlePlay = () => {
    if (prefersCalmMotion()) {
      setStep(atEnd ? 0 : SPIRAL_STEPS);
      return;
    }
    if (atEnd) setStep(0);
    setPlaying((value) => !value);
  };

  return (
    <ReadingFigure
      id="silence/scrubber"
      title={isRtl ? 'شاهد رأياً يختفي دون أن يتغيّر' : 'Watch a view disappear without changing'}
      prompt={
        isRtl
          ? 'كل شكل شخص له رأي ثابت. المصمت يتكلم، والمفرغ صامت. شغّل الزمن أو اسحبه بإصبعك.'
          : 'Each shape is a person with a fixed opinion. Solid ones speak, hollow ones are silent. Play time forward or drag it.'
      }
      source={
        isRtl
          ? 'تشغيل حقيقي لنموذج المختبر بإعداداته الافتراضية (140 فرداً). توضيحي، وليس قياساً لمجتمع.'
          : 'A real run of the lab’s model at its default settings (140 people). Illustrative, not a measurement of any society.'
      }
      done={atEnd}
    >
      <svg
        viewBox={`0 0 ${COLUMNS * 24} ${(SPIRAL_AGENTS / COLUMNS) * 24}`}
        className="block w-full"
        role="img"
        aria-label={
          isRtl
            ? `${Math.round(now.silentPct)}% من المجتمع صامتون في هذه اللحظة`
            : `${Math.round(now.silentPct)}% of the community is silent at this moment`
        }
      >
        {order.map((agent, place) => {
          const speaks = run.speaking[step * SPIRAL_AGENTS + agent] === 1;
          const color = run.minority[agent] === 1 ? VIEW_A : VIEW_B;
          const cx = (place % COLUMNS) * 24 + 12;
          const cy = Math.floor(place / COLUMNS) * 24 + 12;
          const size = speaks ? 8 : 6;
          const shared = {
            fill: speaks ? color : 'transparent',
            stroke: color,
            strokeWidth: 1.6,
            strokeOpacity: speaks ? 1 : 0.55,
          };
          return run.minority[agent] === 1 ? (
            <circle key={agent} cx={cx} cy={cy} r={size} {...shared} />
          ) : (
            <rect key={agent} x={cx - size} y={cy - size} width={size * 2} height={size * 2} rx={2} {...shared} />
          );
        })}
      </svg>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={handlePlay}
          aria-label={
            playing
              ? isRtl ? 'إيقاف مؤقت' : 'Pause'
              : atEnd
                ? isRtl ? 'أعد من البداية' : 'Replay'
                : isRtl ? 'شغّل' : 'Play'
          }
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-text-inverted)]"
        >
          {playing ? <Pause size={20} /> : atEnd ? <RotateCcw size={20} /> : <Play size={20} />}
        </button>
        <input
          type="range"
          dir={isRtl ? 'rtl' : 'ltr'}
          min={0}
          max={SPIRAL_STEPS}
          value={step}
          aria-label={isRtl ? 'الزمن' : 'Time'}
          onChange={(event) => {
            setPlaying(false);
            setStep(Number(event.target.value));
          }}
          className="tds-range-slider"
        />
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <ShareBar label={isRtl ? 'يؤمنون بالرأي (ثابت)' : 'Hold this view (fixed)'} value={now.truePct} color={VIEW_A} />
        <ShareBar label={isRtl ? 'حصته مما يُسمع' : 'Its share of what is heard'} value={now.voicedPct} color={VIEW_A} />
      </div>
      <Verdict>
        {atEnd
          ? isRtl
            ? `صمت ${Math.round(now.majoritySilentPct)}% من الأغلبية (المربعات). لم يغيّر أحد رأيه، ومع ذلك تغيّر ما يسمعه الجميع.`
            : `${Math.round(now.majoritySilentPct)}% of the majority (the squares) has gone quiet. Nobody changed their mind, yet what everyone hears has changed.`
          : isRtl
            ? `صامتون الآن: ${Math.round(now.silentPct)}%.`
            : `Silent right now: ${Math.round(now.silentPct)}%.`}
      </Verdict>
    </ReadingFigure>
  );
}

const LINES = [
  { id: 'A', length: 62 },
  { id: 'B', length: 92 },
  { id: 'C', length: 116 },
] as const;
const CROWD = 5;

/** A miniature of Asch's line judgements: five people answer wrongly before you do. */
export function LineJudgement() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [spoken, setSpoken] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);

  useEffect(() => {
    if (spoken === 0 || spoken >= CROWD) return;
    const timer = window.setTimeout(() => setSpoken((n) => n + 1), prefersCalmMotion() ? 0 : 520);
    return () => window.clearTimeout(timer);
  }, [spoken]);

  const ready = spoken >= CROWD;
  let verdict = isRtl ? 'خمسة أشخاص سيجيبون بصوت مسموع قبلك.' : 'Five people will answer out loud before you.';
  if (answer === 'B') {
    verdict = isRtl
      ? 'B صحيحة، وقلتها وحدك. لو شعرت بلحظة تردد، فهذه هي الكلفة التي تتحدث عنها النظرية. بعض المشاركين الحقيقيين ساروا مع المجموعة.'
      : 'B is right, and you said it alone. If you felt a flicker of hesitation, that is the cost the theory is about. Some real participants went with the group.';
  } else if (answer === 'A') {
    verdict = isRtl
      ? 'سرت مع المجموعة، كما فعل بعض المشاركين الحقيقيين. الخط الصحيح B. السؤال المهم: هل تغيّر ما رأيته، أم ما قلته فقط؟'
      : 'You went with the group, as some real participants did. The matching line is B. The question that matters: did what you saw change, or only what you said?';
  } else if (answer) {
    verdict = isRtl
      ? 'الخط المطابق هو B. لا المجموعة ولا أنت اخترتماه هذه المرة.'
      : 'The matching line is B. Neither the group nor you picked it this time.';
  } else if (ready) {
    verdict = isRtl ? 'دورك. أي خط يطابق الخط الأيسر؟' : 'Your turn. Which line matches the one on the left?';
  }

  return (
    <ReadingFigure
      id="silence/lines"
      title={isRtl ? 'هل تقول ما تراه؟' : 'Would you say what you see?'}
      prompt={
        isRtl
          ? 'أي الخطوط A وB وC يساوي طول الخط المنفرد؟ اسمع المجموعة أولاً، ثم أجب.'
          : 'Which of A, B and C is as long as the line on its own? Hear the group first, then answer.'
      }
      source={
        isRtl
          ? 'تمرين مبسّط مستوحى من تجارب آش (1956). الرسم من عندنا وليس المثيرات الأصلية.'
          : 'A simplified exercise after Asch (1956). The drawing is ours, not the original stimuli.'
      }
      done={answer !== null}
    >
      <svg
        viewBox="0 0 340 232"
        direction="ltr"
        className="mx-auto block w-full max-w-[520px]"
        role="img"
        aria-label={
          isRtl
            ? 'خط مرجعي وثلاثة خطوط: A أقصر منه، وB مساوٍ له، وC أطول'
            : 'A reference line and three others: A is shorter, B is equal, C is longer'
        }
      >
        <g stroke="var(--color-text-primary)" strokeWidth={5} strokeLinecap="round">
          <line x1={60} y1={132} x2={60} y2={132 - 92} />
          {LINES.map((line, i) => (
            <line key={line.id} x1={170 + i * 55} y1={132} x2={170 + i * 55} y2={132 - line.length} />
          ))}
        </g>
        <line x1={112} y1={12} x2={112} y2={142} stroke="var(--color-border)" strokeWidth={1.5} />
        {LINES.map((line, i) => (
          <text key={line.id} x={170 + i * 55} y={154} textAnchor="middle" fontSize={15} fontWeight={600} fill="var(--color-text-secondary)">
            {line.id}
          </text>
        ))}
        {Array.from({ length: CROWD }, (_, i) => (
          <g key={i}>
            <FigureShape x={30 + i * 50} y={204} scale={0.62} />
            {spoken > i && (
              <g className="tds-pop">
                <circle cx={46 + i * 50} cy={178} r={11} fill="var(--color-primary)" />
                <text x={46 + i * 50} y={182.5} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--color-text-inverted)">
                  A
                </text>
              </g>
            )}
          </g>
        ))}
        <YouShape x={290} y={202} scale={0.74} />
        {answer && (
          <g className="tds-pop">
            <circle cx={312} cy={174} r={12} fill="var(--color-text-primary)" />
            <text x={312} y={179} textAnchor="middle" fontSize={14} fontWeight={700} fill="var(--color-surface)">
              {answer}
            </text>
          </g>
        )}
      </svg>
      <div className="mt-4 flex gap-2" dir="ltr">
        {spoken === 0 ? (
          <button type="button" className="tds-btn-primary w-full" onClick={() => setSpoken(1)}>
            {isRtl ? 'اسمع المجموعة' : 'Hear the group'}
          </button>
        ) : (
          LINES.map((line) => (
            <button
              key={line.id}
              type="button"
              disabled={!ready}
              aria-pressed={answer === line.id}
              onClick={() => setAnswer(line.id)}
              className={`${CHOICE_CLASS} flex-1 text-[18px]`}
            >
              {line.id}
            </button>
          ))
        )}
      </div>
      <Verdict>{verdict}</Verdict>
    </ReadingFigure>
  );
}

const SEATS = 8;

/** One decision, seen from the inside: your circle, your threshold, your silence. */
export function ThresholdTable() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [withYou, setWithYou] = useState<readonly boolean[]>(() =>
    Array.from({ length: SEATS }, (_, i) => i % 2 === 0 || i === 1),
  );
  const [threshold, setThreshold] = useState(40);
  const [flips, setFlips] = useState(0);
  const support = (withYou.filter(Boolean).length / SEATS) * 100;
  const speaks = support >= threshold;
  const [lastState, setLastState] = useState(speaks);
  if (speaks !== lastState) {
    setLastState(speaks);
    setFlips((n) => n + 1);
  }

  return (
    <ReadingFigure
      id="silence/threshold"
      title={isRtl ? 'متى تصمت أنت؟' : 'When do you go quiet?'}
      prompt={
        isRtl
          ? 'أنت في الوسط. اضغط من حولك ليصبحوا معك أو ضدك، ثم حرّك العتبة حتى ينقلب قرارك.'
          : 'You are in the middle. Tap the people around you to put them with or against you, then move your threshold until your decision flips.'
      }
      source={
        isRtl
          ? 'القاعدة نفسها التي يتبعها كل فرد في المختبر، دون تأثير الإعلام.'
          : 'The same rule each person in the lab follows, with the media left out.'
      }
      done={flips > 0}
    >
      <div className="grid items-center gap-5 md:grid-cols-2">
        <svg viewBox="0 0 320 276" className="mx-auto block w-full max-w-[400px]">
          {withYou.map((agrees, i) => {
            const angle = -Math.PI / 2 + (i * 2 * Math.PI) / SEATS;
            const x = 160 + 118 * Math.cos(angle);
            const y = 138 + 102 * Math.sin(angle);
            return (
              <g
                key={i}
                role="button"
                tabIndex={0}
                aria-pressed={agrees}
                aria-label={`${isRtl ? 'جار' : 'Neighbour'} ${i + 1}: ${
                  agrees ? (isRtl ? 'معك' : 'with you') : isRtl ? 'ضدك' : 'against you'
                }`}
                className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-[var(--color-focus)]"
                onClick={() => setWithYou((prev) => prev.map((v, k) => (k === i ? !v : v)))}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return;
                  event.preventDefault();
                  setWithYou((prev) => prev.map((v, k) => (k === i ? !v : v)));
                }}
              >
                <line x1={160} y1={138} x2={x} y2={y} stroke={agrees ? VIEW_A : 'var(--viz-default-edge)'} strokeWidth={agrees ? 2.5 : 1.5} strokeDasharray={agrees ? undefined : '4 4'} />
                <circle cx={x} cy={y} r={28} fill="var(--color-surface)" strokeWidth={2.5} />
                <FigureShape x={x} y={y - 2} scale={0.68} fill={agrees ? VIEW_A : VIEW_B} />
                <text x={x + 17} y={y + 22} textAnchor="middle" fontSize={17} fontWeight={700} fill="var(--color-text-primary)">
                  {agrees ? '+' : '−'}
                </text>
              </g>
            );
          })}
          <circle cx={160} cy={138} r={44} fill="var(--color-surface)" stroke={speaks ? VIEW_A : 'var(--color-border)'} strokeWidth={speaks ? 3 : 2} strokeDasharray={speaks ? undefined : '3 5'} />
          <g opacity={speaks ? 1 : 0.4}>
            <YouShape x={160} y={138} scale={1.05} />
          </g>
          {speaks && (
            <g className="tds-pop" fill="none" stroke="var(--color-text-primary)" strokeWidth={2.4} strokeLinecap="round">
              <path d="M 178 108 q 7 6 0 13" />
              <path d="M 185 103 q 12 11 0 23" />
            </g>
          )}
        </svg>
        <div>
          <LabSlider
            label={isRtl ? 'عتبتك: كم تحتاج من التأييد لتتكلم؟' : 'Your threshold: how much support before you speak?'}
            value={threshold}
            min={0}
            max={100}
            step={5}
            onChange={setThreshold}
          />
          <ShareBar label={isRtl ? 'التأييد الذي تراه' : 'Support you can see'} value={support} color={VIEW_A} />
          <Verdict>
            {speaks
              ? isRtl
                ? 'تتكلم. وجيرانك يسمعونك، فيرتفع التأييد الذي يرونه هم أيضاً.'
                : 'You speak. Your neighbours hear you, so the support they see goes up as well.'
              : isRtl
                ? 'تصمت. وكل جار كان يعتمد على سماعك فقد الآن صوتاً في حسابه. من هنا يبدأ اللولب.'
                : 'You stay quiet. Every neighbour who was counting on hearing you has lost a voice in their own tally. This is where the spiral starts.'}
          </Verdict>
        </div>
      </div>
    </ReadingFigure>
  );
}

const CLOUDS = [0.34, 0.1, 0.8].map((r, i) => ({ r, points: correlatedCloud(r, 130, 900 + i) }));

/** What does r = .10 look like? Guess from three unlabelled clouds. */
export function EffectSizeClouds() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [guess, setGuess] = useState<number | null>(null);

  let verdict = isRtl
    ? 'كل نقطة شخص. إلى اليمين: يرى تأييداً أكبر. إلى أعلى: أكثر استعداداً للكلام.'
    : 'Each dot is a person. Further right: sees more support. Higher up: more willing to speak.';
  if (guess !== null) {
    const right = CLOUDS[guess].r === 0.1;
    verdict = `${
      right ? (isRtl ? 'أصبت.' : 'You got it.') : isRtl ? 'ليست هذه؛ هي الوسطى.' : 'Not that one; it is the middle cloud.'
    } ${
      isRtl
        ? 'العلاقة موجودة، لكنك لا تكاد تراها بالعين. السحابة الأولى هي أقوى حالة في التحليل: الحديث مع المقرّبين عن قضايا تمسّ حياتهم. والثالثة للمقارنة فقط، ولم يجدها أحد هنا.'
        : 'The relationship is real, but you can barely see it. The first cloud is the strongest case in the meta-analysis: talking to people close to you about issues you live with. The third is only for comparison; nobody found that here.'
    }`;
  }

  return (
    <ReadingFigure
      id="silence/effect-size"
      title={isRtl ? 'كيف تبدو علاقة «صغيرة»؟' : 'What does a “small” effect look like?'}
      prompt={
        isRtl
          ? 'إحدى هذه السحب لها ارتباط r = .10، وهو متوسط 66 دراسة. أيّها؟'
          : 'One of these clouds has a correlation of r = .10, the average across 66 studies. Which one?'
      }
      source={
        isRtl
          ? 'النقاط مولّدة لتطابق كل ارتباط تماماً، وليست بيانات الدراسات. القيمتان .10 و.34 من Matthes وزملائه (2018).'
          : 'Dots are generated to match each correlation exactly; they are not study data. The values .10 and .34 are from Matthes et al. (2018).'
      }
      done={guess !== null}
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-4" dir="ltr">
        {CLOUDS.map(({ r, points }, i) => (
          <button
            key={r}
            type="button"
            disabled={guess !== null}
            aria-pressed={guess === i}
            aria-label={`${isRtl ? 'السحابة' : 'Cloud'} ${i + 1}`}
            onClick={() => setGuess(i)}
            className={`${CHOICE_CLASS} p-1.5 disabled:opacity-100 sm:p-3 ${
              guess !== null && r === 0.1 ? 'border-[var(--color-success)]!' : ''
            }`}
          >
            <svg viewBox="-3.2 -3.2 6.4 6.4" className="block w-full" aria-hidden="true">
              <path d="M -3 -3 V 3 H 3" fill="none" stroke="var(--color-border)" strokeWidth={0.06} />
              {points.map((p, k) => (
                <circle key={k} cx={Math.max(-2.9, Math.min(3, p.x))} cy={Math.max(-3, Math.min(2.9, -p.y))} r={0.1} fill="var(--color-secondary)" fillOpacity={0.75} />
              ))}
              {guess !== null && (
                <line x1={-2.8} y1={2.8 * r} x2={2.8} y2={-2.8 * r} stroke="var(--color-primary)" strokeWidth={0.13} strokeLinecap="round" />
              )}
            </svg>
            <span className="tds-font-mono mt-1 block text-[13px]">
              {guess === null ? '?' : `r = ${r.toFixed(2).slice(1)}`}
            </span>
          </button>
        ))}
      </div>
      <Verdict>{verdict}</Verdict>
    </ReadingFigure>
  );
}
