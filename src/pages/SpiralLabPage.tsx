import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, Shuffle, UserRound } from 'lucide-react';
import {
  LabLineChart,
  LabMissions,
  LabPage,
  LabPanel,
  LabSlider,
  LabStats,
  PredictionForm,
  ShareSimButton,
} from '../components/labs/LabKit';
import { SpiralCanvas } from '../components/labs/SpiralCanvas';
import { useForceLayout } from '../components/labs/useForceLayout';
import { useNotebook } from '../context/NotebookContext';
import { prefersCalmMotion } from '../utils/motion';
import { usePlatform } from '../context/PlatformContext';
import { SPIRAL_FIELDS, SPIRAL_NETWORKS } from '../engine/simFields';
import { decodeSim, encodeSim, readSimParam } from '../engine/simState';
import {
  SPIRAL_AGENTS,
  SPIRAL_DEFAULTS,
  SPIRAL_STEPS,
  runSpiral,
  type SpiralParams,
} from '../engine/spiral/model';

const COLOR_A = 'var(--color-primary)';
const COLOR_B = 'var(--color-info)';

const COPY = {
  ar: {
    lead: '140 شخصاً يناقشون تغيير موعد الدوام الجامعي. لكل منهم رأي خاص لن يتغير أبداً. كل ما يستطيع فعله هو أن يتكلم أو يصمت، بحسب ما يسمعه حوله.',
    guessTitle: 'توقّع قبل أن تشاهد',
    guessIntro:
      '30% فقط يؤيدون الرأي (أ)، لكن معظمهم متحمسون لا يصمتون، والتغطية الإعلامية تميل إليهم. الآن يتكلم الجميع.',
    guessQuestion: 'بعد 40 خطوة، كم ستكون حصة الرأي (أ) من الأصوات المسموعة؟',
    run: 'شغّل المجتمع',
    play: 'تشغيل',
    pause: 'إيقاف',
    step: 'الخطوة',
    believed: 'يؤمنون بالرأي (أ)',
    heard: 'حصة (أ) مما يُسمع',
    silent: 'صامتون من أصحاب الرأي (ب)',
    neverChanges: 'لا يتغير أبداً',
    your: (g: number) => `توقعك: ${g}%`,
    legend: ['الرأي (أ)، يتكلم', 'الرأي (ب)، يتكلم', 'صامت (الشكل المفرّغ)'],
    canvas: 'شبكة من 140 شخصاً تبيّن من يتكلم ومن يصمت',
    chart: 'ما يُعتقد مقابل ما يُسمع',
    chartA: 'ما يؤمن به الناس (أ)',
    chartB: 'ما يُسمع علناً (أ)',
    x: 'الخطوة',
    controls: 'غيّر الظروف',
    minority: 'حجم أصحاب الرأي (أ)',
    vocal: 'النواة الصلبة في (أ)',
    vocalHint: 'نسبة من لا يصمتون مهما حدث.',
    fear: 'الخوف من العزلة',
    fearHint: 'متوسط التأييد الذي يحتاجه الفرد قبل أن يتكلم.',
    media: 'وزن الإعلام في تقدير الناس',
    coverage: 'حصة الرأي (أ) من التغطية',
    network: 'شكل العلاقات',
    networks: ['جيرة متقاربة', 'حسابات محورية', 'علاقات عشوائية'],
    newRun: 'مجتمع جديد',
    person: 'داخل رأس شخص واحد',
    personHint: 'اضغط على أي شخص في الشبكة، أو اختر واحداً عشوائياً.',
    pick: 'اختر شخصاً',
    opinion: 'رأيه الخاص',
    views: ['(أ)', '(ب)'],
    perceives: 'يظن أن من يوافقونه',
    needs: 'يحتاج قبل أن يتكلم إلى',
    speaks: 'لذلك يتكلم.',
    quiet: 'لذلك يصمت.',
    hardcore: 'من النواة الصلبة: يتكلم دائماً.',
    settle: 'لم يُعد تقدير موقفه بعد.',
    finding: (real: number, heard: number) =>
      heard > real + 5
        ? `لم يغيّر أحدٌ رأيه، ومع ذلك تضخّم حضور الرأي (أ) من ${real}% إلى ${heard}% مما يُسمع، لأن أصحاب الرأي (ب) صمتوا.`
        : heard < real - 5
          ? `لم يغيّر أحدٌ رأيه، لكن الرأي (أ) تراجع من ${real}% إلى ${heard}% مما يُسمع، لأن أصحابه صمتوا.`
          : `في هذه الظروف يقترب ما يُسمع (${heard}%) مما يُعتقد (${real}%): لم يتشكل لولب واضح.`,
    note: 'نموذج توضيحي: عتبات الخوف ووزن الإعلام اختيارات تعليمية، وليست قيماً مقدّرة من مجتمع حقيقي. والأثر المقاس في الدراسات الفعلية أصغر بكثير.',
  },
  en: {
    lead: '140 people are discussing a change to university opening hours. Each has a private opinion that will never change. All they can do is speak or stay quiet, depending on what they hear around them.',
    guessTitle: 'Predict before you watch',
    guessIntro:
      'Only 30% hold view A, but most of them are committed and never go quiet, and media coverage leans their way. Right now everyone is speaking.',
    guessQuestion: 'After 40 steps, what share of audible voices will be view A?',
    run: 'Run the community',
    play: 'Play',
    pause: 'Pause',
    step: 'Step',
    believed: 'Hold view A',
    heard: 'A’s share of what is heard',
    silent: 'View B holders gone quiet',
    neverChanges: 'never changes',
    your: (g: number) => `your guess: ${g}%`,
    legend: ['View A, speaking', 'View B, speaking', 'Silent (hollow shape)'],
    canvas: 'Network of 140 people showing who speaks and who is silent',
    chart: 'What is believed versus what is heard',
    chartA: 'What people believe (A)',
    chartB: 'What is heard in public (A)',
    x: 'Step',
    controls: 'Change the conditions',
    minority: 'Size of view A',
    vocal: 'Hard core within A',
    vocalHint: 'Share who never go quiet, whatever happens.',
    fear: 'Fear of isolation',
    fearHint: 'Average support a person needs before speaking.',
    media: 'Weight of media in people’s judgement',
    coverage: 'View A’s share of coverage',
    network: 'Shape of relationships',
    networks: ['Close neighbours', 'Central accounts', 'Random ties'],
    newRun: 'New community',
    person: 'Inside one person’s head',
    personHint: 'Select anyone in the network, or pick someone at random.',
    pick: 'Pick a person',
    opinion: 'Private opinion',
    views: ['A', 'B'],
    perceives: 'Thinks this many agree',
    needs: 'Needs this many to speak',
    speaks: 'So they speak.',
    quiet: 'So they stay quiet.',
    hardcore: 'Hard core: always speaks.',
    settle: 'Has not reconsidered yet.',
    finding: (real: number, heard: number) =>
      heard > real + 5
        ? `Nobody changed their mind, yet view A swelled from ${real}% to ${heard}% of what is heard, because view B holders went quiet.`
        : heard < real - 5
          ? `Nobody changed their mind, but view A shrank from ${real}% to ${heard}% of what is heard, because its holders went quiet.`
          : `Under these conditions what is heard (${heard}%) stays close to what is believed (${real}%): no clear spiral formed.`,
    note: 'Illustrative model: fear thresholds and media weight are teaching choices, not values estimated from a real society. Effects measured in actual studies are much smaller.',
  },
};

export function SpiralLabPage() {
  const { language } = usePlatform();
  const { recordFinding } = useNotebook();
  const copy = COPY[language];
  const [sharedSim] = useState(readSimParam);
  const [params, setParams] = useState<SpiralParams>(() =>
    decodeSim(SPIRAL_FIELDS, sharedSim, SPIRAL_DEFAULTS),
  );
  const [started, setStarted] = useState(Boolean(sharedSim));
  const [guess, setGuess] = useState(30);
  const [hasGuess, setHasGuess] = useState(false);
  const [step, setStep] = useState(sharedSim ? SPIRAL_STEPS : 0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const run = useMemo(() => runSpiral(params), [params]);
  // The graph depends on two parameters only, so the layout is reused otherwise.
  const graph = useMemo(
    () => runSpiral({ ...SPIRAL_DEFAULTS, network: params.network, seed: params.seed }, 0).neighbours,
    [params.network, params.seed],
  );
  const positions = useForceLayout(graph, params.seed);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => setStep((prev) => Math.min(SPIRAL_STEPS, prev + 1)),
      140,
    );
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (step >= SPIRAL_STEPS) setPlaying(false);
  }, [step]);

  const now = run.series[step];
  const end = run.series[SPIRAL_STEPS];

  const start = () => {
    setStarted(true);
    setHasGuess(true);
    recordFinding('spiral-of-silence', {
      first: guess,
      second: Math.round(end.voicedPct),
    });
    if (prefersCalmMotion()) setStep(SPIRAL_STEPS);
    else setPlaying(true);
  };

  const change = (patch: Partial<SpiralParams>) => {
    setPlaying(false);
    setStep(SPIRAL_STEPS);
    setParams((prev) => ({ ...prev, ...patch }));
  };

  const togglePlay = () => {
    if (!playing && step >= SPIRAL_STEPS) setStep(0);
    setPlaying((prev) => !prev);
  };

  const person = selected === null ? null : selected;
  const offset = step * SPIRAL_AGENTS;

  return (
    <LabPage phenomenonId="spiral-of-silence" lead={copy.lead}>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <LabPanel className="lg:col-span-7">
          <SpiralCanvas
            run={run}
            positions={positions}
            step={step}
            selected={selected}
            onSelect={setSelected}
            ariaLabel={copy.canvas}
          />
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[var(--color-text-secondary)]">
            <li className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: COLOR_A }} />
              {copy.legend[0]}
            </li>
            <li className="inline-flex items-center gap-2">
              <span className="h-3 w-3" style={{ backgroundColor: COLOR_B }} />
              {copy.legend[1]}
            </li>
            <li className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border-[1.5px] border-[var(--color-text-secondary)]" />
              {copy.legend[2]}
            </li>
          </ul>
        </LabPanel>

        <div className="lg:col-span-5">
          {!started ? (
            <LabPanel title={copy.guessTitle}>
              <p className="tds-type-body mb-5 text-[var(--color-text-secondary)]">
                {copy.guessIntro}
              </p>
              <PredictionForm
                question={copy.guessQuestion}
                value={guess}
                onChange={setGuess}
                submitLabel={copy.run}
                onSubmit={start}
              />
            </LabPanel>
          ) : (
            <LabPanel>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[4px] bg-[var(--color-primary)] px-4 text-[14px] font-medium text-[var(--color-text-inverted)] hover:bg-[var(--color-primary-hover)] cursor-pointer"
                >
                  {playing ? (
                    <Pause size={16} aria-hidden="true" />
                  ) : (
                    <Play size={16} aria-hidden="true" />
                  )}
                  {playing ? copy.pause : copy.play}
                </button>
                <input
                  type="range"
                  dir="ltr"
                  min={0}
                  max={SPIRAL_STEPS}
                  value={step}
                  aria-label={copy.step}
                  onChange={(event) => {
                    setPlaying(false);
                    setStep(Number(event.target.value));
                  }}
                  className="tds-range-slider min-w-0 flex-1"
                />
                <span
                  dir="ltr"
                  className="w-7 shrink-0 tds-font-mono tds-tabular-nums text-[14px] font-semibold"
                >
                  {step}
                </span>
              </div>
              <div className="mt-4">
                <LabStats
                  items={[
                    {
                      label: copy.believed,
                      value: `${Math.round(now.truePct)}%`,
                      note: copy.neverChanges,
                      color: 'var(--color-text-muted)',
                    },
                    {
                      label: copy.heard,
                      value: `${Math.round(now.voicedPct)}%`,
                      note: hasGuess ? copy.your(guess) : undefined,
                      color: COLOR_A,
                    },
                    {
                      label: copy.silent,
                      value: `${Math.round(now.majoritySilentPct)}%`,
                      color: COLOR_B,
                    },
                  ]}
                />
              </div>
              <p
                aria-live="polite"
                className="mt-5 min-h-[5.2em] text-[16px] leading-[1.75] text-[var(--color-text-primary)]"
              >
                {step === SPIRAL_STEPS &&
                  copy.finding(Math.round(end.truePct), Math.round(end.voicedPct))}
              </p>
            </LabPanel>
          )}
        </div>
      </div>

      {started && (
        <>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <LabPanel title={copy.controls} className="lg:col-span-5">
              <div className="space-y-4">
                <LabSlider label={copy.minority} value={params.minorityPct} min={5} max={50} onChange={(v) => change({ minorityPct: v })} />
                <LabSlider label={copy.vocal} hint={copy.vocalHint} value={params.vocalPct} min={0} max={100} step={5} onChange={(v) => change({ vocalPct: v })} />
                <LabSlider label={copy.fear} hint={copy.fearHint} value={params.fearPct} min={10} max={80} onChange={(v) => change({ fearPct: v })} />
                <LabSlider label={copy.media} value={params.mediaPct} min={0} max={100} step={5} onChange={(v) => change({ mediaPct: v })} />
                <LabSlider label={copy.coverage} value={params.coveragePct} min={0} max={100} step={5} onChange={(v) => change({ coveragePct: v })} />
                <fieldset>
                  <legend className="text-[14px] font-medium">{copy.network}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SPIRAL_NETWORKS.map((network, index) => (
                      <button
                        key={network}
                        type="button"
                        aria-pressed={params.network === network}
                        onClick={() => change({ network })}
                        className={`min-h-11 rounded-[4px] border px-3 text-[14px] cursor-pointer ${
                          params.network === network
                            ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-text-inverted)]'
                            : 'border-[var(--color-border)] bg-[var(--color-bg-paper)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]'
                        }`}
                      >
                        {copy.networks[index]}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(null);
                      change({ seed: (params.seed * 7 + 13) % 9973 || 1 });
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[var(--color-secondary)] px-3 text-[13px] font-medium text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] cursor-pointer"
                  >
                    <Shuffle size={15} aria-hidden="true" />
                    {copy.newRun}
                  </button>
                  <ShareSimButton sim={encodeSim(SPIRAL_FIELDS, params)} />
                </div>
              </div>
            </LabPanel>

            <div className="min-w-0 space-y-5 lg:col-span-7">
              <LabPanel>
                <LabLineChart
                  title={copy.chart}
                  xLabel={copy.x}
                  marker={step}
                  series={[
                    {
                      label: copy.chartA,
                      color: COLOR_B,
                      values: run.series.map((s) => s.truePct),
                      dashed: true,
                    },
                    {
                      label: copy.chartB,
                      color: COLOR_A,
                      values: run.series.map((s) => s.voicedPct),
                    },
                  ]}
                />
              </LabPanel>

              <LabPanel title={copy.person}>
                {person === null ? (
                  <p className="text-[15px] text-[var(--color-text-secondary)]">
                    {copy.personHint}
                  </p>
                ) : (
                  <PersonReading
                    isA={run.minority[person] === 1}
                    isVocal={run.vocal[person] === 1}
                    threshold={run.thresholds[person] * 100}
                    perceivedA={run.perceived[offset + person] * 100}
                    speaks={run.speaking[offset + person] === 1}
                    copy={copy}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setSelected(Math.floor(Math.random() * SPIRAL_AGENTS))}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[var(--color-secondary)] px-3 text-[13px] font-medium text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] cursor-pointer"
                >
                  <UserRound size={15} aria-hidden="true" />
                  {copy.pick}
                </button>
              </LabPanel>
            </div>
          </div>

          <LabMissions
            missions={[
              {
                id: 'loud',
                text: {
                  ar: 'اجعل رأياً لا يتجاوز أصحابه 30% يشكّل أكثر من نصف ما يُسمع.',
                  en: 'Make a view held by no more than 30% fill over half of what is heard.',
                },
                done: params.minorityPct <= 30 && end.voicedPct > 50,
              },
              {
                id: 'vanish',
                text: {
                  ar: 'اجعل الرأي (أ) يختفي تقريباً من النقاش (أقل من 5%) مع أن أصحابه ما زالوا 20% على الأقل.',
                  en: 'Make view A almost vanish from the conversation (under 5%) while at least 20% still hold it.',
                },
                done: params.minorityPct >= 20 && end.voicedPct < 5,
              },
              {
                id: 'honest',
                text: {
                  ar: 'أبقِ الخوف عند 50% أو أكثر، واجعل ما يُسمع يطابق ما يُعتقد بفارق لا يزيد على 3 نقاط.',
                  en: 'Keep fear at 50% or more, yet bring what is heard within 3 points of what is believed.',
                },
                done:
                  params.fearPct >= 50 &&
                  Math.abs(end.voicedPct - end.truePct) <= 3,
              },
            ]}
          />
          <p className="max-w-[75ch] text-[13px] leading-[1.7] text-[var(--color-text-muted)]">
            {copy.note}
          </p>
        </>
      )}
    </LabPage>
  );
}

interface PersonReadingProps {
  isA: boolean;
  isVocal: boolean;
  threshold: number;
  perceivedA: number;
  speaks: boolean;
  copy: (typeof COPY)['ar'] | (typeof COPY)['en'];
}

function PersonReading({
  isA,
  isVocal,
  threshold,
  perceivedA,
  speaks,
  copy,
}: PersonReadingProps) {
  const agree = isA ? perceivedA : 100 - perceivedA;
  const expected = agree >= threshold;
  const verdict = isVocal
    ? copy.hardcore
    : expected !== speaks
      ? copy.settle
      : speaks
        ? copy.speaks
        : copy.quiet;
  const rows = [
    [copy.opinion, isA ? copy.views[0] : copy.views[1]],
    [copy.perceives, `${Math.round(agree)}%`],
    [copy.needs, isVocal ? '0%' : `${Math.round(threshold)}%`],
  ];
  return (
    <div aria-live="polite">
      <dl className="divide-y divide-[var(--color-divider)] text-[15px]">
        {rows.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-4 py-2">
            <dt className="text-[var(--color-text-secondary)]">{term}</dt>
            <dd dir="ltr" className="tds-font-mono font-semibold">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-[16px] font-semibold text-[var(--color-text-primary)]">
        {verdict}
      </p>
    </div>
  );
}
