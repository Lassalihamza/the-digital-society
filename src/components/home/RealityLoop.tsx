import { useEffect, useRef, useState } from 'react';
import { StudyScene } from '../common/StudyScene';
import { usePlatform } from '../../context/PlatformContext';
import { useNotebook, type NotebookFinding } from '../../context/NotebookContext';
import { EXPERIMENTS, getPillarRoute } from '../../data/experiments';
import type { BilingualText, PhenomenonId } from '../../types/phenomenon';

interface Station {
  id: PhenomenonId;
  verb: BilingualText;
  text: BilingualText;
}

/** The order in which one post passes through the four phenomena. */
const STATIONS: readonly Station[] = [
  {
    id: 'algorithmic-curation',
    verb: { ar: 'يُرتَّب', en: 'It gets ranked' },
    text: {
      ar: 'منشور حاد النبرة يجلب تفاعلاً، فترفعه الخلاصة فوق غيره.',
      en: 'A heated post draws reactions, so the feed lifts it above the rest.',
    },
  },
  {
    id: 'majority-illusion',
    verb: { ar: 'يبدو سائداً', en: 'It looks popular' },
    text: {
      ar: 'تشاركه حسابات كثيرة المتابعين، فيراه كثيرون رأي الأغلبية حولهم.',
      en: 'Well-connected accounts share it, so many people see it as the majority view around them.',
    },
  },
  {
    id: 'illusory-truth',
    verb: { ar: 'يبدو صحيحاً', en: 'It feels true' },
    text: {
      ar: 'تصادفه مرة ثانية وثالثة، فتقرأ ألفته على أنها صدق.',
      en: 'You meet it a second and third time, and read its familiarity as truth.',
    },
  },
  {
    id: 'spiral-of-silence',
    verb: { ar: 'يُسكت غيره', en: 'It silences others' },
    text: {
      ar: 'من يخالفه يظن نفسه وحيداً فيصمت، فلا يبقى في الخلاصة سواه.',
      en: 'Those who disagree think they are alone and go quiet, which leaves the feed with little else.',
    },
  },
];

function describeFinding(
  id: PhenomenonId,
  finding: NotebookFinding,
  isRtl: boolean,
): string {
  const { first, second } = finding;
  if (id === 'illusory-truth') {
    return isRtl
      ? `تقييمك: ${second.toFixed(1)} من 6 للمكرر، و${first.toFixed(1)} للجديد.`
      : `Your ratings: ${second.toFixed(1)} of 6 for repeated, ${first.toFixed(1)} for new.`;
  }
  return isRtl
    ? `توقعك ${first}%، والنتيجة ${second}%.`
    : `You guessed ${first}%; it was ${second}%.`;
}

/** Plays its change each time the station scrolls or swipes into view. */
function StationScene({ id }: { id: PhenomenonId }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting) timer = window.setTimeout(() => setActive(true), 450);
        else setActive(false);
      },
      { threshold: 0.75 },
    );
    observer.observe(element);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="rounded-[8px] bg-[var(--color-surface)] p-3">
      <StudyScene id={id} active={active} />
    </div>
  );
}

export function RealityLoop() {
  const { language, navigate } = usePlatform();
  const { findings, played, clearNotebook } = useNotebook();
  const isRtl = language === 'ar';
  const hasFindings = Object.keys(findings).length > 0 || played.length > 0;

  return (
    <section className="tds-section-pad border-t border-[var(--color-divider)] bg-[var(--color-surface-muted)]">
      <div className="tds-container">
        <h2 className="tds-font-display tds-type-h2 max-w-[30ch] text-[var(--color-text-primary)]">
          {isRtl
            ? 'كيف يتحوّل منشور واحد إلى «رأي عام»؟'
            : 'How does one post become “public opinion”?'}
        </h2>
        <p className="tds-type-body mt-3 max-w-[65ch] text-[var(--color-text-secondary)]">
          {isRtl
            ? 'الظواهر الأربع ليست فصولاً منفصلة. يمكن لكل منها أن تغذّي التي تليها، ثم تعود الدائرة إلى بدايتها. هذه قراءة تركيبية نقترحها للتفكير، وليست نموذجاً اختُبر كاملاً في دراسة واحدة.'
            : 'The four phenomena are not separate chapters. Each can feed the next, and then the circle returns to its start. This synthesis is our own way of thinking them together, not a model that any single study has tested whole.'}
        </p>

        <ol
          tabIndex={0}
          aria-label={isRtl ? 'رحلة منشور واحد في أربع محطات' : 'One post’s journey in four stations'}
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0"
        >
          {STATIONS.map((station, index) => {
            const experiment = EXPERIMENTS[station.id];
            const finding = findings[station.id];
            return (
              <li
                key={station.id}
                className="w-[82%] max-w-[340px] shrink-0 snap-center lg:w-auto lg:max-w-none"
              >
                <StationScene id={station.id} />
                <h3 className="tds-font-display mt-4 text-[21px] leading-[1.4] text-[var(--color-text-primary)]">
                  <bdi style={{ color: `var(${experiment.accentToken})` }}>{index + 1}</bdi>{' '}
                  {station.verb[language]}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.7] text-[var(--color-text-secondary)]">
                  {station.text[language]}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(getPillarRoute(experiment, 'lab'))}
                  className="mt-1 min-h-11 text-start text-[14px] font-semibold underline underline-offset-4 cursor-pointer"
                  style={{ color: `var(${experiment.accentToken})` }}
                >
                  {isRtl ? 'جرّب: ' : 'Try it: '}
                  {experiment.title[language]}
                </button>
                {finding && (
                  <p className="text-[14px] font-medium text-[var(--color-text-primary)]">
                    {describeFinding(station.id, finding, isRtl)}
                  </p>
                )}
              </li>
            );
          })}
        </ol>

        {hasFindings && (
          <p className="mt-7 flex flex-wrap items-center gap-x-3 text-[13px] text-[var(--color-text-secondary)]">
            {isRtl
              ? 'نتائجك وتقدّمك ومسودات أوراق العمل محفوظة في هذا المتصفح فقط.'
              : 'Your results, progress and worksheet drafts are saved in this browser only.'}
            <button
              type="button"
              onClick={clearNotebook}
              className="min-h-11 font-medium underline underline-offset-4 hover:text-[var(--color-primary)] cursor-pointer"
            >
              {isRtl ? 'مسحها كلها' : 'Clear them all'}
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
