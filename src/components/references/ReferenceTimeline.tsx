import { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { EXPERIMENTS, EXPERIMENT_LIST } from '../../data/experiments';
import { ACADEMIC_REFERENCES } from '../../data/references';
import type { AcademicReference } from '../../types/phenomenon';

const FIRST = 1950;
const SPAN = 5;
const BINS = Array.from({ length: 16 }, (_, i) => FIRST + i * SPAN).map((from) => ({
  from,
  refs: ACADEMIC_REFERENCES.filter((ref) => ref.year >= from && ref.year < from + SPAN).sort(
    (a, b) => a.year - b.year,
  ),
}));

/** Seventy-five years of sources at a glance. Filters dim it; a tap opens one. */
export function ReferenceTimeline({ shown }: { shown: readonly AcademicReference[] }) {
  const { language, setReferencesFilter } = usePlatform();
  const isRtl = language === 'ar';
  const [pickedId, setPickedId] = useState<string | null>(null);
  const visible = new Set(shown.map((ref) => ref.id));
  const picked = ACADEMIC_REFERENCES.find((ref) => ref.id === pickedId);

  return (
    <section aria-labelledby="timeline-heading">
      <h2 id="timeline-heading" className="tds-font-display text-[21px] text-[var(--color-text-primary)]">
        {isRtl ? 'خمسة وسبعون عاماً من السؤال نفسه' : 'Seventy-five years of the same question'}
      </h2>
      <p className="mt-1 text-[15px] leading-[1.65] text-[var(--color-text-secondary)]">
        {isRtl ? 'كل نقطة مصدر. اضغط واحدة لتعرف ما أضافته.' : 'Each dot is a source. Tap one to see what it added.'}
      </p>
      <ol dir="ltr" className="mt-4 flex items-end border-b-2 border-[var(--color-border)]">
        {BINS.map(({ from, refs }) => (
          <li key={from} className="min-w-0 flex-1">
            <ul className="flex flex-col-reverse items-center">
              {refs.map((ref) => {
                const study = EXPERIMENTS[ref.phenomena[0]];
                const on = visible.has(ref.id);
                return (
                  <li key={ref.id} className="w-full">
                    <button
                      type="button"
                      aria-pressed={pickedId === ref.id}
                      aria-label={`${ref.authors} (${ref.year})`}
                      onClick={() => setPickedId(ref.id)}
                      className="flex h-[26px] w-full cursor-pointer items-center justify-center"
                    >
                      <span
                        className={`block rounded-full transition-[width,height,opacity] duration-200 ${
                          pickedId === ref.id ? 'h-[22px] w-[22px] ring-2 ring-[var(--color-text-primary)]' : 'h-[16px] w-[16px]'
                        }`}
                        style={{ backgroundColor: `var(${study.accentToken})`, opacity: on ? 1 : 0.18 }}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
      <div dir="ltr" className="tds-font-mono flex justify-between pt-1.5 text-[13px] text-[var(--color-text-muted)]" aria-hidden="true">
        {[1950, 1975, 2000, 2025].map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[var(--color-text-secondary)]">
        {EXPERIMENT_LIST.map((study) => (
          <li key={study.id} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: `var(${study.accentToken})` }} />
            {study.title[language]}
          </li>
        ))}
      </ul>
      {picked && (
        <div key={picked.id} role="status" className="tds-pop mt-4 border-s-[3px] ps-4" style={{ borderColor: `var(${EXPERIMENTS[picked.phenomena[0]].accentToken})` }}>
          <p dir="ltr" className="text-start text-[14px] text-[var(--color-text-secondary)]">
            {picked.authors} ({picked.year})
          </p>
          <p className="mt-1 text-[15px] leading-[1.7] text-[var(--color-text-primary)]">{picked.keyFinding[language]}</p>
          <button
            type="button"
            onClick={() => setReferencesFilter({ highlightedRefId: picked.id })}
            className="min-h-11 cursor-pointer text-[14px] font-semibold text-[var(--color-primary)] underline underline-offset-4"
          >
            {isRtl ? 'اذهب إلى بطاقته' : 'Go to its entry'}
          </button>
        </div>
      )}
    </section>
  );
}
