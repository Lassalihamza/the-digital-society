import { Fragment, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import {
  MAJORITY_ILLUSION_THEORY_COPY,
  THEORY_STORY_CHAPTERS,
  type StoryChapterId,
} from '../../../data/phenomena/majorityIllusionStory';
import { FootnoteCitation } from '../FootnoteCitation';

export function TheoryStoryMap() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const copy = MAJORITY_ILLUSION_THEORY_COPY[language].station03;
  const [selectedChapterId, setSelectedChapterId] =
    useState<StoryChapterId>('majority-illusion');

  const FlowArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="station-03-heading"
      className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <span
            dir="ltr"
            className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono text-[12px] font-semibold text-[var(--color-primary)] shrink-0 mt-0.5"
          >
            {copy.index}
          </span>
          <h2
            id="station-03-heading"
            className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
          >
            {copy.title}
          </h2>
        </div>
        <p
          className={`text-[14.5px] sm:text-[15px] text-[var(--color-text-secondary)] max-w-[65ch] ${
            isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
          }`}
        >
          {copy.subtitle}
        </p>
      </div>

      {/* 3 Connected Story Chapters */}
      <div className="flex flex-col md:flex-row md:items-stretch gap-3 md:gap-2">
        {THEORY_STORY_CHAPTERS.map((chapter, index) => {
          const isSelected = chapter.id === selectedChapterId;

          return (
            <Fragment key={chapter.id}>
              <article
                className={`flex-1 min-w-0 rounded-[6px] border p-4 flex flex-col justify-between gap-3 transition-colors ${
                  isSelected
                    ? 'bg-[var(--color-primary-soft)]/55 border-[var(--color-primary)] shadow-[var(--shadow-card)]'
                    : 'bg-[var(--color-surface-muted)]/45 border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]/75'
                }`}
              >
                <div className="space-y-2.5">
                  {/* Card Top Bar: Selection trigger + separate Citation triggers */}
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-[var(--color-border)]/80">
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => setSelectedChapterId(chapter.id)}
                      className="flex-1 min-w-0 text-start cursor-pointer rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          dir="ltr"
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-[4px] tds-font-mono text-[12px] font-semibold shrink-0 ${
                            isSelected
                              ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)]'
                              : 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)]'
                          }`}
                        >
                          {chapter.chapterNumber}
                        </span>
                        <h3 className="tds-font-display text-[17px] font-semibold text-[var(--color-text-primary)] leading-snug">
                          {isRtl ? chapter.titleAr : chapter.titleEn}
                        </h3>
                      </div>
                      {isRtl && (
                        <bdi
                          dir="ltr"
                          className="inline-block tds-font-en-editorial text-[13px] text-[var(--color-text-secondary)]"
                        >
                          ({chapter.titleEn})
                        </bdi>
                      )}
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0 pt-0.5">
                      {chapter.referenceIds.map((refId) => (
                        <FootnoteCitation
                          key={refId}
                          refId={refId}
                          phenomenonId="majority-illusion"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Clickable Core Idea Body */}
                  <button
                    type="button"
                    onClick={() => setSelectedChapterId(chapter.id)}
                    className="w-full text-start space-y-2 cursor-pointer rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
                  >
                    {chapter.secondaryTerm && (
                      <div className="text-[12px] font-semibold text-[var(--color-primary)]">
                        {chapter.secondaryTerm[language]}
                      </div>
                    )}

                    <p
                      className={`text-[14.5px] text-[var(--color-text-primary)] ${
                        isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
                      }`}
                    >
                      {chapter.coreIdea[language]}
                    </p>
                  </button>
                </div>

                {/* Expandable 1-line Connection Note */}
                {isSelected ? (
                  <div className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-primary-line)] border-s-[3px] border-s-[var(--color-primary)] p-3 space-y-1">
                    <div className="text-[11.5px] font-semibold text-[var(--color-primary)]">
                      {copy.connectionLabel}
                    </div>
                    <p
                      className={`text-[13.5px] text-[var(--color-text-primary)] ${
                        isRtl ? 'leading-[1.75]' : 'leading-[1.6]'
                      }`}
                    >
                      {chapter.connectionNote[language]}
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedChapterId(chapter.id)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] pt-1 cursor-pointer text-start focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
                  >
                    <span>{copy.tapHint}</span>
                    <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
              </article>

              {/* Directional Connector */}
              {index < THEORY_STORY_CHAPTERS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center text-[var(--color-primary)]/75 shrink-0 py-0.5 md:py-0"
                >
                  <FlowArrow
                    size={18}
                    strokeWidth={1.75}
                    className="hidden md:block"
                  />
                  <ArrowDown
                    size={18}
                    strokeWidth={1.75}
                    className="block md:hidden"
                  />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      {/* Calm 1-Line Scientific Boundary Callout */}
      <div
        className={`rounded-[6px] bg-[var(--color-surface-muted)]/55 border border-[var(--color-border)] border-s-[3px] border-s-[var(--color-secondary)] px-4 py-3 text-[14px] ${
          isRtl ? 'leading-[1.75]' : 'leading-[1.6]'
        } text-[var(--color-text-primary)]`}
      >
        <strong className="font-semibold text-[var(--color-secondary)]">
          {copy.boundaryPrefix}
        </strong>{' '}
        <span>{copy.boundaryText}</span>
      </div>
    </section>
  );
}
