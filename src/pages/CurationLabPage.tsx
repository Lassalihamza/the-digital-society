import { useMemo, useState } from 'react';
import { Clock, Flame, Shuffle } from 'lucide-react';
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
import { useNotebook } from '../context/NotebookContext';
import { usePlatform } from '../context/PlatformContext';
import { FEED_SNIPPETS } from '../data/feedSnippets';
import {
  FEED_DEFAULTS,
  runFeed,
  type FeedParams,
  type FeedPost,
} from '../engine/feed/model';
import { FEED_FIELDS } from '../engine/simFields';
import { decodeSim, encodeSim, readSimParam } from '../engine/simState';
import type { Language } from '../types/platform';

const COPY = {
  ar: {
    lead: 'اقتراح بإغلاق الحرم الجامعي أمام السيارات يشغل 400 شخص، وكلهم ينشرون بالمعدل نفسه. أمامك خلاصة قصيرة. تصفّحها كما تتصفح هاتفك.',
    yourFeed: 'خلاصتك الآن',
    guessTitle: 'ما رأي المجتمع برأيك؟',
    guessIntro: 'لا تَعُدّ المنشورات. اعتمد على الانطباع الذي خرجت به.',
    guessQuestion: 'كم نسبة المعارضين للاقتراح بين الأشخاص الـ 400؟',
    reveal: 'اكشف الخلاصة الأخرى',
    ranked: 'مرتّبة بالتفاعل',
    chrono: 'الأحدث أولاً',
    oppose: 'معارض',
    support: 'مؤيد',
    heated: 'نبرة حادة',
    ago: (n: number) => (n === 0 ? 'الآن' : `قبل ${n} س`),
    reactions: (n: number) => `التفاعلات: ${n}`,
    truth: 'المعارضون في الواقع',
    seenRanked: 'في الخلاصة المرتّبة',
    seenChrono: 'في الخلاصة الزمنية',
    your: (g: number) => `توقعك: ${g}%`,
    window: (n: number) => `من آخر ${n} منشورات`,
    finding: (t: number, r: number, c: number) =>
      r - t > 5
        ? `المعارضون ${t}% من المجتمع، لكنهم يحتلون ${r}% من الخلاصة المرتّبة منذ البداية، مقابل ${c}% من الخلاصة الزمنية. لم يُحذف منشور واحد؛ تغيّر الترتيب فقط.`
        : `المعارضون ${t}% من المجتمع، و${r}% من الخلاصة المرتّبة منذ البداية. في هذه الظروف ينقل الترتيب صورة قريبة من الواقع.`,
    controls: 'أنت الآن مهندس الخلاصة',
    rank: 'وزن التفاعل في الترتيب',
    rankHint: '0% يعني ترتيباً زمنياً خالصاً.',
    arousal: 'جاذبية النبرة الحادة',
    arousalHint: 'كم مرة يزيد احتمال التفاعل مع منشور حاد.',
    heat: 'حدة المعارضين',
    heatHint: 'نسبة منشوراتهم ذات النبرة الحادة.',
    opposeSize: 'حجم المعارضة الفعلي',
    windowSize: 'عدد المنشورات في النافذة',
    newRun: 'مجتمع جديد',
    chart: 'حصة المعارضين مما رآه القارئ منذ البداية',
    lineRanked: 'الخلاصة المرتّبة',
    lineChrono: 'الخلاصة الزمنية',
    x: 'الساعة',
    note: 'نموذج مبسّط: لا يمثل خوارزمية أي منصة بعينها، والمنشورات مكتوبة لغرض التعليم. جعلنا المعارضين أكثر حدةً افتراضاً؛ ويمكنك عكس النتيجة بخفض حدتهم.',
  },
  en: {
    lead: 'A proposal to close the campus to cars has 400 people talking, all posting equally often. Below is a short feed. Scroll it the way you would on your phone.',
    yourFeed: 'Your feed right now',
    guessTitle: 'What does the community think?',
    guessIntro: 'Don’t count the posts. Go with the impression you were left with.',
    guessQuestion: 'What share of the 400 people oppose the proposal?',
    reveal: 'Show the other feed',
    ranked: 'Ranked by engagement',
    chrono: 'Newest first',
    oppose: 'Against',
    support: 'For',
    heated: 'heated tone',
    ago: (n: number) => (n === 0 ? 'now' : `${n}h ago`),
    reactions: (n: number) => `${n} ${n === 1 ? 'reaction' : 'reactions'}`,
    truth: 'Opponents in reality',
    seenRanked: 'In the ranked feed',
    seenChrono: 'In the newest-first feed',
    your: (g: number) => `your guess: ${g}%`,
    window: (n: number) => `of the last ${n} posts`,
    finding: (t: number, r: number, c: number) =>
      r - t > 5
        ? `Opponents are ${t}% of the community, yet fill ${r}% of the ranked feed over the whole run, against ${c}% of the newest-first feed. Not one post was deleted; only the order changed.`
        : `Opponents are ${t}% of the community and ${r}% of the ranked feed over the whole run. Under these conditions ranking gives a picture close to reality.`,
    controls: 'Now you run the feed',
    rank: 'Weight of engagement in ranking',
    rankHint: '0% is purely chronological.',
    arousal: 'Pull of a heated tone',
    arousalHint: 'How many times likelier a heated post is to be engaged with.',
    heat: 'How heated opponents are',
    heatHint: 'Share of their posts written in a heated tone.',
    opposeSize: 'Actual size of the opposition',
    windowSize: 'Posts in the window',
    newRun: 'New community',
    chart: 'Opponents’ share of everything the reader has seen',
    lineRanked: 'Ranked feed',
    lineChrono: 'Newest-first feed',
    x: 'Hour',
    note: 'A simplified model: it represents no specific platform’s algorithm, and the posts were written for teaching. We made opponents the more heated camp by default; lower their heat to undo the result.',
  },
};

type CurationCopy = (typeof COPY)[Language];

function snippetFor(post: FeedPost, language: Language): string {
  const set = FEED_SNIPPETS[post.opposes ? 'oppose' : 'support'];
  return (post.heated ? set.heated : set.calm)[post.variant][language];
}

function FeedColumn({
  title,
  icon,
  posts,
  round,
  copy,
  language,
  showStance,
}: {
  title: string;
  icon: 'ranked' | 'chrono';
  posts: readonly FeedPost[];
  round: number;
  copy: CurationCopy;
  language: Language;
  showStance: boolean;
}) {
  const Icon = icon === 'ranked' ? Flame : Clock;
  return (
    <section className="min-w-0 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <h2 className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-3 text-[15px] font-semibold">
        <Icon size={16} aria-hidden="true" />
        {title}
      </h2>
      <ol
        tabIndex={0}
        aria-label={title}
        className="max-h-[440px] divide-y divide-[var(--color-divider)] overflow-y-auto"
      >
        {posts.map((post) => (
          <li key={post.id} className="px-4 py-3">
            <p className="text-[15px] leading-[1.65] text-[var(--color-text-primary)]">
              {snippetFor(post, language)}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--color-text-muted)]">
              {showStance && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-text-primary)]">
                  <span
                    className={`h-2.5 w-2.5 ${post.opposes ? 'rounded-full' : ''}`}
                    style={{
                      backgroundColor: post.opposes
                        ? 'var(--color-primary)'
                        : 'var(--color-info)',
                    }}
                  />
                  {post.opposes ? copy.oppose : copy.support}
                </span>
              )}
              {showStance && post.heated && <span>{copy.heated}</span>}
              <span>{copy.ago(round - post.round)}</span>
              <span>{copy.reactions(post.engagements)}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CurationLabPage() {
  const { language } = usePlatform();
  const { recordFinding } = useNotebook();
  const copy = COPY[language];
  const [sharedSim] = useState(readSimParam);
  const [params, setParams] = useState<FeedParams>(() =>
    decodeSim(FEED_FIELDS, sharedSim, FEED_DEFAULTS),
  );
  const [revealed, setRevealed] = useState(Boolean(sharedSim));
  const [guess, setGuess] = useState(50);
  const [hasGuess, setHasGuess] = useState(false);

  const run = useMemo(() => runFeed(params), [params]);
  const lastRound = run.rounds.length - 1;
  const last = run.rounds[lastRound];
  const truth = Math.round(run.trueOpposePct);
  const ranked = Math.round(last.rankedSummary.opposeSeenPct);
  const chrono = Math.round(last.chronologicalSummary.opposeSeenPct);

  const change = (patch: Partial<FeedParams>) =>
    setParams((prev) => ({ ...prev, ...patch }));

  return (
    <LabPage phenomenonId="algorithmic-curation" lead={copy.lead}>
      {!revealed ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <FeedColumn
              title={copy.yourFeed}
              icon="ranked"
              posts={last.ranked}
              round={lastRound}
              copy={copy}
              language={language}
              showStance={false}
            />
          </div>
          <LabPanel title={copy.guessTitle} className="self-start lg:col-span-5">
            <p className="tds-type-body mb-5 text-[var(--color-text-secondary)]">
              {copy.guessIntro}
            </p>
            <PredictionForm
              question={copy.guessQuestion}
              value={guess}
              onChange={setGuess}
              submitLabel={copy.reveal}
              onSubmit={() => {
                recordFinding('algorithmic-curation', {
                  first: guess,
                  second: truth,
                });
                setHasGuess(true);
                setRevealed(true);
              }}
            />
          </LabPanel>
        </div>
      ) : (
        <>
          <LabPanel>
            <LabStats
              items={[
                {
                  label: copy.truth,
                  value: `${truth}%`,
                  note: hasGuess ? copy.your(guess) : undefined,
                  color: 'var(--color-text-muted)',
                },
                {
                  label: copy.seenRanked,
                  value: `${ranked}%`,
                  color: 'var(--color-primary)',
                },
                {
                  label: copy.seenChrono,
                  value: `${chrono}%`,
                  color: 'var(--color-info)',
                },
              ]}
            />
            <p
              aria-live="polite"
              className="mt-5 max-w-[75ch] text-[16px] leading-[1.75]"
            >
              {copy.finding(truth, ranked, chrono)}
            </p>
          </LabPanel>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <FeedColumn
              title={copy.ranked}
              icon="ranked"
              posts={last.ranked}
              round={lastRound}
              copy={copy}
              language={language}
              showStance
            />
            <FeedColumn
              title={copy.chrono}
              icon="chrono"
              posts={last.chronological}
              round={lastRound}
              copy={copy}
              language={language}
              showStance
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <LabPanel title={copy.controls} className="lg:col-span-5">
              <div className="space-y-4">
                <LabSlider label={copy.rank} hint={copy.rankHint} value={params.rankPct} min={0} max={100} step={5} onChange={(v) => change({ rankPct: v })} />
                <LabSlider label={copy.arousal} hint={copy.arousalHint} value={params.arousalX10} min={10} max={60} step={5} format={(v) => `×${(v / 10).toFixed(1)}`} onChange={(v) => change({ arousalX10: v })} />
                <LabSlider label={copy.heat} hint={copy.heatHint} value={params.heatPct} min={0} max={100} step={5} onChange={(v) => change({ heatPct: v })} />
                <LabSlider label={copy.opposeSize} value={params.opposePct} min={5} max={60} step={5} onChange={(v) => change({ opposePct: v })} />
                <LabSlider label={copy.windowSize} value={params.windowSize} min={5} max={20} format={String} onChange={(v) => change({ windowSize: v })} />
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => change({ seed: (params.seed * 7 + 13) % 9973 || 1 })}
                    className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[var(--color-secondary)] px-3 text-[13px] font-medium text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] cursor-pointer"
                  >
                    <Shuffle size={15} aria-hidden="true" />
                    {copy.newRun}
                  </button>
                  <ShareSimButton sim={encodeSim(FEED_FIELDS, params)} />
                </div>
              </div>
            </LabPanel>
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <LabPanel>
                <LabLineChart
                  title={copy.chart}
                  xLabel={copy.x}
                  marker={lastRound}
                  series={[
                    {
                      label: copy.lineRanked,
                      color: 'var(--color-primary)',
                      values: run.rounds.map((r) => r.rankedSummary.opposeSeenPct),
                    },
                    {
                      label: copy.lineChrono,
                      color: 'var(--color-info)',
                      values: run.rounds.map(
                        (r) => r.chronologicalSummary.opposeSeenPct,
                      ),
                      dashed: true,
                    },
                  ]}
                />
              </LabPanel>
              <LabMissions
                missions={[
                  {
                    id: 'few',
                    text: {
                      ar: 'اجعل معارضةً لا تتجاوز 15% تملأ أكثر من نصف الخلاصة المرتّبة.',
                      en: 'Make an opposition of no more than 15% fill over half of the ranked feed.',
                    },
                    done:
                      params.opposePct <= 15 &&
                      last.rankedSummary.opposeSeenPct > 50,
                  },
                  {
                    id: 'fair',
                    text: {
                      ar: 'أبقِ وزن التفاعل عند 60% أو أكثر، واجعل الخلاصة المرتّبة صادقة بفارق لا يزيد على 3 نقاط.',
                      en: 'Keep engagement weight at 60% or more, yet make the ranked feed honest to within 3 points.',
                    },
                    done:
                      params.rankPct >= 60 &&
                      Math.abs(
                        last.rankedSummary.opposeSeenPct - run.trueOpposePct,
                      ) <= 3,
                  },
                ]}
              />
            </div>
          </div>
          <p className="max-w-[75ch] text-[13px] leading-[1.7] text-[var(--color-text-muted)]">
            {copy.note}
          </p>
        </>
      )}
    </LabPage>
  );
}
