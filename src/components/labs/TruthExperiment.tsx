import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { useNotebook } from '../../context/NotebookContext';
import { usePlatform } from '../../context/PlatformContext';
import { TRUTH_STATEMENTS } from '../../data/truthStatements';
import { planExperiment, scoreExperiment } from '../../engine/truth/experiment';
import { LabPanel } from './LabKit';

type Phase = 'intro' | 'read' | 'between' | 'judge' | 'result';

const COPY = {
  ar: {
    introTitle: 'الجزء الأول: أنت المشارك',
    intro: 'ستقرأ ست عبارات وتقول إن كانت مثيرة للاهتمام. بعدها ستحكم على صحة اثنتي عشرة عبارة. لا تبحث عن الإجابات؛ نريد حدسك. نحو دقيقتين.',
    begin: 'ابدأ القراءة',
    read: 'هل تثير هذه العبارة اهتمامك؟',
    interest: ['لا', 'قليلاً', 'نعم'],
    betweenTitle: 'انتهت القراءة',
    between: 'في التجارب الحقيقية يُترك هنا فاصل، من دقائق إلى أسابيع. خذ نفساً، وانظر بعيداً عن الشاشة لحظة. ثم احكم على العبارات التالية: بعضها صحيح وبعضها خاطئ.',
    judgeStart: 'ابدأ الحكم',
    judge: 'كم تبدو لك هذه العبارة صحيحة؟',
    low: 'خاطئة قطعاً',
    high: 'صحيحة قطعاً',
    of: 'من',
    result: 'نتيجتك',
    repeated: 'عبارات قرأتها من قبل',
    fresh: 'عبارات جديدة',
    up: (d: string) => `منحت العبارات التي سبق أن قرأتها ${d} درجة إضافية في المتوسط. نصف كل مجموعة صحيح ونصفها خاطئ، فلا فرق بينهما إلا أنك رأيت إحداهما من قبل.`,
    flat: 'لم يظهر لديك فرق يُذكر بين المكرر والجديد. هذا طبيعي: الأثر متوسط عبر مجموعات كبيرة، ولا يظهر عند كل شخص في كل مرة.',
    down: (d: string) => `قيّمت العبارات الجديدة أعلى بمقدار ${d} درجة، أي عكس المتوقع. يحدث ذلك كثيراً مع شخص واحد و12 عبارة فقط.`,
    caveat: 'لا تعدّ هذه نتيجة علمية عنك: 12 عبارة أقل بكثير مما يكفي. أنت عشت التصميم، لا القياس.',
    debrief: 'الإجابات الصحيحة',
    debriefNote: 'التجربة نفسها كررت عليك معلومات خاطئة، لذلك من واجبها أن تصححها.',
    yours: 'تقييمك',
    seen: 'قرأتها من قبل',
    again: 'أعد التجربة بتوزيع جديد',
  },
  en: {
    introTitle: 'Part one: you are the participant',
    intro: 'You will read six statements and say whether each is interesting. Then you will judge how true twelve statements are. Don’t look anything up; we want your gut feeling. About two minutes.',
    begin: 'Start reading',
    read: 'Do you find this interesting?',
    interest: ['No', 'A little', 'Yes'],
    betweenTitle: 'Reading done',
    between: 'Real experiments leave a gap here, from minutes to weeks. Take a breath and look away from the screen for a moment. Then judge the next statements: some are true and some are false.',
    judgeStart: 'Start judging',
    judge: 'How true does this seem to you?',
    low: 'Definitely false',
    high: 'Definitely true',
    of: 'of',
    result: 'Your result',
    repeated: 'Statements you had read before',
    fresh: 'New statements',
    up: (d: string) => `You gave statements you had already read ${d} extra points on average. Half of each set is true and half false, so the only difference is that you had seen one set before.`,
    flat: 'You showed almost no difference between repeated and new. That is normal: the effect is an average over large groups and does not appear in every person every time.',
    down: (d: string) => `You rated new statements ${d} points higher, the opposite of the usual pattern. That happens often with one person and only 12 statements.`,
    caveat: 'This is not a scientific finding about you: 12 statements are far too few. You experienced the design, not a measurement.',
    debrief: 'The correct answers',
    debriefNote: 'The experiment itself repeated false information to you, so it owes you a correction.',
    yours: 'Your rating',
    seen: 'read before',
    again: 'Run it again with a new split',
  },
};

const BY_ID = new Map(TRUTH_STATEMENTS.map((item) => [item.id, item]));
const newSeed = () => 1 + Math.floor(Math.random() * 9998);

const choiceClass =
  'min-h-12 flex-1 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-bg-paper)] text-[16px] font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-error-banner-bg)] cursor-pointer';

interface TruthExperimentProps {
  /** Called once the participant has judged every statement. */
  onFinish: () => void;
}

export function TruthExperiment({ onFinish }: TruthExperimentProps) {
  const { language } = usePlatform();
  const { recordFinding } = useNotebook();
  const copy = COPY[language];
  const [seed, setSeed] = useState(newSeed);
  const [phase, setPhase] = useState<Phase>('intro');
  const [index, setIndex] = useState(0);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const plan = useMemo(() => planExperiment(TRUTH_STATEMENTS, seed), [seed]);
  const queue = phase === 'read' ? plan.exposure : plan.judgement;
  const current = BY_ID.get(queue[index]);

  // Keyboard and screen-reader users land on each new statement.
  useEffect(() => {
    if (phase !== 'intro') headingRef.current?.focus({ preventScroll: true });
  }, [phase, index]);

  const answerReading = () => {
    if (index + 1 < plan.exposure.length) setIndex(index + 1);
    else {
      setIndex(0);
      setPhase('between');
    }
  };

  const answerJudgement = (value: number) => {
    const next = { ...ratings, [queue[index]]: value };
    setRatings(next);
    if (index + 1 < plan.judgement.length) {
      setIndex(index + 1);
      return;
    }
    const score = scoreExperiment(next, plan.exposure);
    recordFinding('illusory-truth', {
      first: score.newMean,
      second: score.repeatedMean,
    });
    setPhase('result');
    onFinish();
  };

  const restart = () => {
    setSeed(newSeed());
    setRatings({});
    setIndex(0);
    setPhase('intro');
  };

  if (phase === 'intro' || phase === 'between') {
    const isIntro = phase === 'intro';
    return (
      <LabPanel>
        <div className="max-w-[62ch]">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="tds-font-display text-[21px] sm:text-[24px] outline-none"
          >
            {isIntro ? copy.introTitle : copy.betweenTitle}
          </h2>
          <p className="tds-type-body mt-3 text-[var(--color-text-secondary)]">
            {isIntro ? copy.intro : copy.between}
          </p>
          <button
            type="button"
            onClick={() => setPhase(isIntro ? 'read' : 'judge')}
            className="tds-btn-primary mt-5 w-full sm:w-auto"
          >
            {isIntro ? copy.begin : copy.judgeStart}
          </button>
        </div>
      </LabPanel>
    );
  }

  if (phase === 'result') {
    const { repeatedMean, newMean } = scoreExperiment(ratings, plan.exposure);
    const diff = repeatedMean - newMean;
    const size = Math.abs(diff).toFixed(1);
    const rows = [
      { label: copy.repeated, value: repeatedMean, color: 'var(--color-primary)' },
      { label: copy.fresh, value: newMean, color: 'var(--color-info)' },
    ];
    return (
      <LabPanel>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="tds-font-display text-[22px] outline-none"
        >
          {copy.result}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-7 lg:grid-cols-2">
          <div>
            {rows.map((row) => (
              <div key={row.label} className="mb-4">
                <div className="text-[14px] font-medium">{row.label}</div>
                <div className="mt-1 flex items-center gap-3">
                  <div className="h-5 flex-1 rounded-[2px] bg-[var(--color-surface-muted)]">
                    <div
                      className="h-full rounded-e-[4px]"
                      style={{
                        width: `${(row.value / 6) * 100}%`,
                        backgroundColor: row.color,
                      }}
                    />
                  </div>
                  <span dir="ltr" className="tds-font-mono text-[15px] font-semibold">
                    {row.value.toFixed(1)} / 6
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-3 text-[16px] leading-[1.75]">
            <p>
              {diff >= 0.25
                ? copy.up(size)
                : diff <= -0.25
                  ? copy.down(size)
                  : copy.flat}
            </p>
            <p className="text-[14px] text-[var(--color-text-secondary)]">
              {copy.caveat}
            </p>
          </div>
        </div>

        <h3 className="tds-font-display mt-7 border-t border-[var(--color-border)] pt-6 text-[19px]">
          {copy.debrief}
        </h3>
        <p className="mt-1 text-[14px] text-[var(--color-text-secondary)]">
          {copy.debriefNote}
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {TRUTH_STATEMENTS.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-3 border-b border-[var(--color-divider)] py-3"
            >
              {item.isTrue ? (
                <Check size={18} className="mt-1 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
              ) : (
                <X size={18} className="mt-1 shrink-0 text-[var(--color-error)]" aria-hidden="true" />
              )}
              <div className="min-w-0 text-[15px] leading-[1.65]">
                <p className="text-[var(--color-text-secondary)]">{item.text[language]}</p>
                <p className="font-medium">{item.answer[language]}</p>
                <p className="text-[13px] text-[var(--color-text-muted)]">
                  {copy.yours}: <bdi dir="ltr">{ratings[item.id]} / 6</bdi>
                  {plan.exposure.includes(item.id) && ` · ${copy.seen}`}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <button type="button" onClick={restart} className="tds-btn-secondary mt-6">
          <RotateCcw size={16} aria-hidden="true" />
          {copy.again}
        </button>
      </LabPanel>
    );
  }

  const isReading = phase === 'read';
  return (
    <LabPanel>
      <div className="mx-auto max-w-[640px]">
        <div className="flex items-center gap-3 text-[13px] text-[var(--color-text-muted)]">
          <progress
            className="tds-challenge-progress"
            max={queue.length}
            value={index}
            aria-hidden="true"
          />
          <span className="shrink-0 tds-tabular-nums">
            {index + 1} {copy.of} {queue.length}
          </span>
        </div>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="tds-font-display flex min-h-[150px] items-center text-[22px] sm:text-[27px] leading-[1.55] outline-none"
        >
          {current?.text[language]}
        </h2>
        <p id="truth-question" className="text-[15px] font-medium text-[var(--color-text-secondary)]">
          {isReading ? copy.read : copy.judge}
        </p>
        <div role="group" aria-labelledby="truth-question" className="mt-3 flex gap-2">
          {isReading
            ? copy.interest.map((label) => (
                <button key={label} type="button" onClick={answerReading} className={choiceClass}>
                  {label}
                </button>
              ))
            : [1, 2, 3, 4, 5, 6].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-label={`${value} / 6${value === 1 ? `: ${copy.low}` : value === 6 ? `: ${copy.high}` : ''}`}
                  onClick={() => answerJudgement(value)}
                  className={choiceClass}
                >
                  {value}
                </button>
              ))}
        </div>
        {!isReading && (
          <div className="mt-2 flex justify-between text-[13px] text-[var(--color-text-muted)]">
            <span>{copy.low}</span>
            <span>{copy.high}</span>
          </div>
        )}
      </div>
    </LabPanel>
  );
}
