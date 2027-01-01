import { useMemo, useState } from 'react';
import {
  LabLineChart,
  LabMissions,
  LabPage,
  LabPanel,
  LabSlider,
  LabStats,
  ShareSimButton,
} from '../components/labs/LabKit';
import { TruthExperiment } from '../components/labs/TruthExperiment';
import { usePlatform } from '../context/PlatformContext';
import { TRUTH_FIELDS } from '../engine/simFields';
import { decodeSim, encodeSim, readSimParam } from '../engine/simState';
import {
  TRUTH_DEFAULTS,
  TRUTH_READERS,
  runTruthModel,
  type TruthParams,
} from '../engine/truth/model';

const COPY = {
  ar: {
    lead: 'لا نموذج هنا في البداية، ولا رسوم بيانية. أنت موضوع التجربة. بعدها ستدير نموذجاً لمئة قارئ وترى ما يقوّي الأثر وما يكسره.',
    locked: 'يظهر الجزء الثاني بعد أن تنهي التجربة، كي لا يؤثر في إجاباتك.',
    skip: 'انتقل إليه الآن',
    modelTitle: 'الجزء الثاني: مئة قارئ وشائعة واحدة',
    modelLead: 'كل مربع قارئ. يمتلئ حين يميل صاحبه إلى أن الادعاء صحيح أكثر من كونه خاطئاً.',
    before: 'عند أول لقاء',
    after: (n: number) => `بعد ${n} من مرات التكرار`,
    leaning: (n: number) => `${n} من 100 يميلون إلى تصديقه`,
    novel: 'تقدير الصدق دون تكرار',
    repeated: 'تقدير الصدق مع التكرار',
    effect: 'أثر التكرار وحده',
    points: 'نقطة',
    repetitions: 'عدد مرات التكرار',
    plausibility: 'معقولية الادعاء',
    plausibilityHint: 'كم يبدو مقنعاً من أول نظرة.',
    check: 'قراء يسألون: هل هذا دقيق؟',
    checkHint: 'عادة واحدة بسيطة عند القراءة الأولى.',
    delay: 'أيام منذ آخر تكرار',
    controls: 'حرّك الشائعة',
    chart: 'متوسط الصدق المُدرَك كلما زاد التكرار',
    line: 'الصدق المُدرَك',
    base: 'خط البداية (دون تكرار)',
    x: 'التكرار',
    note: 'شكل المنحنى (قفزة كبيرة أولاً ثم زيادات أصغر) يتبع الأدبيات، لكن الأرقام توضيحية ولم تُقدَّر من بيانات. لا تستشهد بها بوصفها نتائج.',
  },
  en: {
    lead: 'No model to begin with, and no charts. You are the subject. Afterwards you will run a model of one hundred readers and see what strengthens the effect and what breaks it.',
    locked: 'Part two appears when you finish, so that it cannot sway your answers.',
    skip: 'Go to it now',
    modelTitle: 'Part two: one hundred readers, one rumour',
    modelLead: 'Each square is a reader. It fills when that reader leans towards the claim being true rather than false.',
    before: 'On first contact',
    after: (n: number) => `After ${n} ${n === 1 ? 'repetition' : 'repetitions'}`,
    leaning: (n: number) => `${n} of 100 lean towards believing it`,
    novel: 'Rated truth, no repetition',
    repeated: 'Rated truth, repeated',
    effect: 'Effect of repetition alone',
    points: 'points',
    repetitions: 'Number of repetitions',
    plausibility: 'Plausibility of the claim',
    plausibilityHint: 'How convincing it looks at first glance.',
    check: 'Readers who ask: is this accurate?',
    checkHint: 'One small habit at first reading.',
    delay: 'Days since the last repetition',
    controls: 'Move the rumour',
    chart: 'Average perceived truth as repetition grows',
    line: 'Perceived truth',
    base: 'Starting line (no repetition)',
    x: 'Repetitions',
    note: 'The curve’s shape (a big first jump, then smaller gains) follows the literature, but the numbers are illustrative and were not estimated from data. Do not cite them as findings.',
  },
};

function ReaderGrid({
  title,
  beliefs,
  caption,
  color,
}: {
  title: string;
  beliefs: readonly number[];
  caption: string;
  color: string;
}) {
  return (
    <figure className="min-w-0">
      <figcaption className="text-[14px] font-medium">{title}</figcaption>
      <div aria-hidden="true" className="mt-2 grid max-w-[230px] grid-cols-10 gap-[3px]">
        {beliefs.map((belief, index) => (
          <span
            key={index}
            className="aspect-square rounded-[2px] border transition-colors duration-200"
            style={{
              borderColor: color,
              backgroundColor: belief > 0.5 ? color : 'transparent',
            }}
          />
        ))}
      </div>
      <p className="mt-2 text-[13px] text-[var(--color-text-secondary)]">{caption}</p>
    </figure>
  );
}

export function TruthLabPage() {
  const { language } = usePlatform();
  const copy = COPY[language];
  // Seeing the model first would tell participants what to expect.
  const [showModel, setShowModel] = useState(() => readSimParam() !== null);
  const [params, setParams] = useState<TruthParams>(() =>
    decodeSim(TRUTH_FIELDS, readSimParam(), TRUTH_DEFAULTS),
  );
  const run = useMemo(() => runTruthModel(params), [params]);
  const change = (patch: Partial<TruthParams>) =>
    setParams((prev) => ({ ...prev, ...patch }));

  // Same readers in the same squares, ordered by their first impression.
  const readers = useMemo(
    () => [...run.readers].sort((a, b) => b.novel - a.novel),
    [run],
  );
  const novel = readers.map((reader) => reader.novel);
  const repeated = readers.map((reader) => reader.repeated);
  const leaning = (beliefs: number[]) => beliefs.filter((b) => b > 0.5).length;
  const effect = run.repeatedPct - run.novelPct;

  return (
    <LabPage phenomenonId="illusory-truth" lead={copy.lead}>
      <TruthExperiment onFinish={() => setShowModel(true)} />

      {!showModel && (
        <p className="flex flex-wrap items-center gap-x-3 text-[14px] text-[var(--color-text-secondary)]">
          {copy.locked}
          <button
            type="button"
            onClick={() => setShowModel(true)}
            className="min-h-11 font-medium text-[var(--color-primary)] underline underline-offset-4 cursor-pointer"
          >
            {copy.skip}
          </button>
        </p>
      )}

      {showModel && (
        <>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <LabPanel title={copy.modelTitle} className="lg:col-span-7">
              <p className="tds-type-body -mt-1 mb-5 text-[var(--color-text-secondary)]">
                {copy.modelLead}
              </p>
              <div className="grid grid-cols-1 gap-6 min-[420px]:grid-cols-2">
                <ReaderGrid
                  title={copy.before}
                  beliefs={novel}
                  caption={copy.leaning(leaning(novel))}
                  color="var(--color-info)"
                />
                <ReaderGrid
                  title={copy.after(params.repetitions)}
                  beliefs={repeated}
                  caption={copy.leaning(leaning(repeated))}
                  color="var(--color-primary)"
                />
              </div>
              <div className="mt-6">
                <LabStats
                  items={[
                    {
                      label: copy.novel,
                      value: `${Math.round(run.novelPct)}%`,
                      color: 'var(--color-info)',
                    },
                    {
                      label: copy.repeated,
                      value: `${Math.round(run.repeatedPct)}%`,
                      color: 'var(--color-primary)',
                    },
                    {
                      label: copy.effect,
                      value: `+${effect.toFixed(1)}`,
                      note: copy.points,
                    },
                  ]}
                />
              </div>
            </LabPanel>

            <LabPanel title={copy.controls} className="lg:col-span-5">
              <div className="space-y-4">
                <LabSlider label={copy.repetitions} value={params.repetitions} min={0} max={12} format={String} onChange={(v) => change({ repetitions: v })} />
                <LabSlider label={copy.plausibility} hint={copy.plausibilityHint} value={params.plausibilityPct} min={10} max={90} step={5} onChange={(v) => change({ plausibilityPct: v })} />
                <LabSlider label={copy.check} hint={copy.checkHint} value={params.checkPct} min={0} max={100} step={5} onChange={(v) => change({ checkPct: v })} />
                <LabSlider label={copy.delay} value={params.delayDays} min={0} max={60} format={String} onChange={(v) => change({ delayDays: v })} />
                <ShareSimButton sim={encodeSim(TRUTH_FIELDS, params)} />
              </div>
            </LabPanel>

            <LabPanel className="lg:col-span-7">
              <LabLineChart
                title={copy.chart}
                xLabel={copy.x}
                marker={params.repetitions}
                series={[
                  { label: copy.line, color: 'var(--color-primary)', values: run.curve },
                  {
                    label: copy.base,
                    color: 'var(--color-info)',
                    values: run.curve.map(() => run.novelPct),
                    dashed: true,
                  },
                ]}
              />
            </LabPanel>
            <div className="min-w-0 lg:col-span-5">
              <LabMissions
                missions={[
                  {
                    id: 'push',
                    text: {
                      ar: 'خذ ادعاءً معقوليته 45% أو أقل، وارفع متوسط صدقه المُدرَك فوق 60%.',
                      en: 'Take a claim with plausibility of 45% or less and push its average perceived truth above 60%.',
                    },
                    done: params.plausibilityPct <= 45 && run.repeatedPct > 60,
                  },
                  {
                    id: 'resist',
                    text: {
                      ar: 'كرّر الادعاء 6 مرات على الأقل، واجعل أثر التكرار أقل من 5 نقاط.',
                      en: 'Repeat the claim at least 6 times and keep the effect of repetition under 5 points.',
                    },
                    done: params.repetitions >= 6 && effect < 5,
                  },
                ]}
              />
            </div>
          </div>
          <p className="max-w-[75ch] text-[13px] leading-[1.7] text-[var(--color-text-muted)]">
            {copy.note} (<bdi dir="ltr">n = {TRUTH_READERS}</bdi>)
          </p>
        </>
      )}
    </LabPage>
  );
}
