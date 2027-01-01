import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useNotebook } from '../../context/NotebookContext';
import { usePlatform } from '../../context/PlatformContext';
import { STUDY_PREVIEWS } from '../../data/studyPreviews';
import { PLAYABLE_FIGURES } from '../phenomenon/figures/playable';
import { StudyScene } from '../common/StudyScene';
import type { ExperimentDefinition } from '../../types/phenomenon';

/** One study: its name, a number to guess before seeing it, and its three pillars. */
export function StudyCard({ experiment }: { experiment: ExperimentDefinition }) {
  const { language, navigate } = usePlatform();
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const preview = STUDY_PREVIEWS[experiment.id];
  const answer = Number.parseInt(preview.to, 10);
  const [guess, setGuess] = useState(50);
  const [revealed, setRevealed] = useState(false);
  const { played } = useNotebook();
  const figures = PLAYABLE_FIGURES[experiment.id];
  const playedHere = figures.filter((id) => played.includes(id)).length;
  const accent = `var(${experiment.accentToken})`;

  return (
    <article className="tds-card-active flex min-w-0 flex-col">
      <h3 className="tds-font-display tds-type-h2 flex flex-wrap items-baseline gap-x-2.5 text-[var(--color-text-primary)]">
        <span
          dir="ltr"
          className="tds-font-mono tds-tabular-nums text-[15px] font-semibold"
          style={{ color: accent }}
        >
          {experiment.number}
        </span>
        <span>{experiment.title[language]}</span>
        {isRtl && (
          <bdi
            dir="ltr"
            className="tds-font-en-editorial text-[17px] font-normal text-[var(--color-text-secondary)]"
          >
            {experiment.title.en}
          </bdi>
        )}
      </h3>
      <p className="mt-1 text-[16px] font-medium" style={{ color: accent }}>
        {experiment.subtitle[language]}
      </p>
      <p className="tds-type-body mt-3 text-[var(--color-text-secondary)]">
        {experiment.summary[language]}
      </p>

      <div className="mt-5 rounded-[8px] bg-[var(--color-surface-muted)] p-4">
        <StudyScene id={experiment.id} active={revealed} className="mx-auto max-w-[360px]" />
        <p className="mt-3 text-[15px] leading-[1.6] text-[var(--color-text-primary)]">
          <bdi dir="ltr" className="tds-font-mono tds-tabular-nums text-[22px] font-semibold">
            {preview.from}
          </bdi>{' '}
          {preview.fromLabel[language]}
        </p>
        {revealed ? (
          <div role="status">
            <p className="text-[15px] leading-[1.6] text-[var(--color-text-primary)]">
              <bdi
                dir="ltr"
                className="tds-pop tds-font-mono tds-tabular-nums inline-block text-[34px] font-semibold leading-[1.2]"
                style={{ color: accent }}
              >
                {preview.to}
              </bdi>{' '}
              {preview.toLabel[language]}
            </p>
            <div dir="ltr" aria-hidden="true" className="relative mt-3 h-2 rounded-full bg-[var(--color-border)]">
              <span
                className="absolute inset-y-0 rounded-full opacity-45"
                style={{
                  left: `${Math.min(guess, answer)}%`,
                  width: `${Math.abs(guess - answer)}%`,
                  backgroundColor: accent,
                }}
              />
              <span className="absolute -top-1.5 h-5 w-1 rounded-full bg-[var(--color-text-primary)]" style={{ left: `calc(${guess}% - 2px)` }} />
              <span className="absolute -top-1.5 h-5 w-5 rounded-full" style={{ left: `calc(${answer}% - 10px)`, backgroundColor: accent }} />
            </div>
            <div className="mt-2 flex min-h-11 items-center justify-between gap-3 text-[14px] text-[var(--color-text-secondary)]">
              <span>
                {isRtl ? 'توقعك: ' : 'Your guess: '}
                <bdi dir="ltr">{guess}%</bdi>
              </span>
              <button
                type="button"
                onClick={() => setRevealed(false)}
                className="min-h-11 cursor-pointer font-medium underline underline-offset-4"
              >
                {isRtl ? 'خمّن مجدداً' : 'Guess again'}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <label htmlFor={`guess-${experiment.id}`} className="text-[15px] leading-[1.6] text-[var(--color-text-primary)]">
              <bdi
                dir="ltr"
                className="tds-font-mono tds-tabular-nums text-[34px] font-semibold leading-[1.2]"
                style={{ color: accent }}
              >
                {guess}%
              </bdi>{' '}
              {preview.toLabel[language]}
              {isRtl ? '؟ خمّن.' : '? Take a guess.'}
            </label>
            <div className="flex items-center gap-4">
              <input
                id={`guess-${experiment.id}`}
                type="range"
                dir="ltr"
                min={0}
                max={100}
                value={guess}
                onChange={(event) => setGuess(Number(event.target.value))}
                className="tds-range-slider"
              />
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="min-h-11 shrink-0 cursor-pointer rounded-[4px] bg-[var(--color-text-primary)] px-4 text-[14px] font-semibold text-[var(--color-surface)]"
              >
                {isRtl ? 'اكشف' : 'Reveal'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto pt-3">
        {experiment.pillars.map((pillar, index) => (
          <button
            key={pillar.id}
            type="button"
            onClick={() => navigate(pillar.route)}
            className="group flex min-h-11 w-full items-center gap-3 rounded-[4px] px-1 text-start text-[15px] font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-primary)] cursor-pointer"
          >
            <span
              dir="ltr"
              className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-text-muted)]"
            >
              {experiment.number}.{index + 1}
            </span>
            {pillar.label[language]}
            {pillar.id === 'theory' && playedHere > 0 && (
              <span className="text-[13px] font-normal text-[var(--color-text-secondary)]">
                {isRtl
                  ? `جرّبت ${playedHere} من ${figures.length}`
                  : `${playedHere} of ${figures.length} figures tried`}
              </span>
            )}
            <ArrowIcon
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="ms-auto shrink-0 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)]"
            />
          </button>
        ))}
      </div>
    </article>
  );
}
