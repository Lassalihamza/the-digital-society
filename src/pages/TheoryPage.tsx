import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Compass, FlaskConical } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  MAJORITY_ILLUSION_THEORY_COPY,
  REFLEXIVITY_OPTIONS,
  THEORY_ENDNOTE_IDS,
  type ReflexivityOptionId,
} from '../data/phenomena/majorityIllusion';
import { FootnoteCitation } from '../components/phenomenon/FootnoteCitation';
import { EverydayScenePlate } from '../components/phenomenon/theory/EverydayScenePlate';
import { SignalledConceptMap } from '../components/phenomenon/theory/SignalledConceptMap';
import { TheoryStoryMap } from '../components/phenomenon/theory/TheoryStoryMap';

export function TheoryPage() {
  const { language, navigate } = usePlatform();
  const isRtl = language === 'ar';
  const copy = MAJORITY_ILLUSION_THEORY_COPY[language];
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const [selectedReflection, setSelectedReflection] =
    useState<ReflexivityOptionId | null>('leaders-echo');

  const activeReflection = REFLEXIVITY_OPTIONS.find(
    (opt) => opt.id === selectedReflection,
  );

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full max-w-full overflow-x-clip focus:outline-none"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12">
        {/* Compact Editorial Masthead */}
        <header className="space-y-3 border-b border-[#E2DCCE] pb-6">
          <p
            dir="ltr"
            className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[#94432E] uppercase text-start"
          >
            {copy.masthead.eyebrow}
          </p>

          <h1 className="tds-font-display tds-type-h1 text-[#292A26] flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span>{copy.masthead.titleAr}</span>
            {isRtl && (
              <bdi
                dir="ltr"
                className="inline-block tds-font-en-editorial text-[24px] sm:text-[30px] font-normal text-[#5D6058]"
              >
                ({copy.masthead.titleEn})
              </bdi>
            )}
          </h1>

          <p
            className={`text-[16px] sm:text-[17px] text-[#5D6058] max-w-[65ch] ${
              isRtl ? 'leading-[1.85]' : 'leading-[1.65]'
            }`}
          >
            {copy.masthead.subtitle}
          </p>
        </header>

        {/* Station 01: Everyday Intuitive Scene */}
        <EverydayScenePlate />

        {/* Station 02: Signalled Concept Map */}
        <SignalledConceptMap />

        {/* Station 03: Connected Theory Story Map */}
        <TheoryStoryMap />

        {/* Station 04: Reflexivity Micro-Card, Endnotes & Clean Handoff */}
        <div className="space-y-6">
          {/* Reflexivity Micro-Card */}
          <section
            aria-labelledby="station-04-heading"
            className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-4"
          >
            <div className="flex items-start gap-3">
              <span
                dir="ltr"
                className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[#EAE5DA] border border-[#D5CEC0] tds-font-mono text-[12px] font-semibold text-[#94432E] shrink-0 mt-0.5"
              >
                {copy.station04.index}
              </span>
              <div className="space-y-1">
                <h2
                  id="station-04-heading"
                  className="tds-font-display tds-type-h2 text-[#292A26]"
                >
                  {copy.station04.title}
                </h2>
                <p
                  className={`text-[15px] text-[#292A26] max-w-[65ch] ${
                    isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
                  }`}
                >
                  {copy.station04.question}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {REFLEXIVITY_OPTIONS.map((option) => {
                const isSelected = option.id === selectedReflection;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedReflection(option.id)}
                    className={`flex-1 min-h-[44px] px-4 py-2.5 rounded-[4px] border text-[14px] font-medium text-start transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                      isSelected
                        ? 'bg-[#94432E] border-[#94432E] text-[#FFFCF6]'
                        : 'bg-[#EAE5DA]/60 border-[#D5CEC0] text-[#292A26] hover:bg-[#EAE5DA]'
                    }`}
                  >
                    {option.promptPill[language]}
                  </button>
                );
              })}
            </div>

            {activeReflection && (
              <div
                aria-live="polite"
                className={`rounded-[6px] bg-[#EAE5DA]/75 border border-[#D5CEC0] border-s-[3px] border-s-[#94432E] p-3.5 text-[14.5px] text-[#292A26] max-w-[65ch] ${
                  isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
                }`}
              >
                {activeReflection.insight[language]}
              </div>
            )}
          </section>

          {/* Compact Endnotes Row */}
          <section
            aria-label={copy.station04.endnotesLabel}
            className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 min-w-0">
              <span className="text-[13px] font-semibold text-[#5D6058]">
                {copy.station04.endnotesLabel}
              </span>
              <div className="flex flex-wrap items-center gap-1">
                {THEORY_ENDNOTE_IDS.map((refId) => (
                  <FootnoteCitation
                    key={refId}
                    refId={refId}
                    phenomenonId="majority-illusion"
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate('references', {
                  referencesFilter: { phenomenon: 'majority-illusion' },
                })
              }
              className="inline-flex items-center gap-1.5 min-h-[40px] text-[13px] font-medium text-[#5E6C52] hover:text-[#94432E] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer rounded-[4px] py-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
            >
              <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.station04.openAllLabel}</span>
            </button>
          </section>

          {/* Clean Handoff Strip */}
          <section
            aria-labelledby="theory-handoff-heading"
            className="rounded-[8px] bg-[#EAE5DA] border border-[#D5CEC0] p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1">
              <p
                dir="ltr"
                className="tds-font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#94432E] uppercase text-start"
              >
                {copy.station04.handoffEyebrow}
              </p>
              <h2
                id="theory-handoff-heading"
                className="tds-font-display text-[20px] sm:text-[22px] font-semibold text-[#292A26]"
              >
                {copy.station04.handoffTitle}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('exp01-discover')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] bg-[#94432E] hover:bg-[#7F3929] active:bg-[#6E3023] text-[#FFFCF6] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
              >
                <FlaskConical size={17} strokeWidth={1.75} aria-hidden="true" />
                <span>{copy.station04.primaryCta}</span>
                <ForwardArrow size={17} strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate('exp01-applied')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] border border-[#5E6C52] text-[#5E6C52] hover:bg-[#E2E8DA] active:bg-[#D4DDCE] bg-[#FBF9F4] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
              >
                <Compass size={17} strokeWidth={1.75} aria-hidden="true" />
                <span>{copy.station04.secondaryCta}</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
