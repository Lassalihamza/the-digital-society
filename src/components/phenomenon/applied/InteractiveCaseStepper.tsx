import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
} from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import type { PhenomenonAppliedGuide, PhenomenonId } from '../../../types/phenomenon';
import { BidiText } from '../../common/BidiText';
import { FootnoteCitation } from '../FootnoteCitation';
import { GapChart } from './GapChart';

interface InteractiveCaseStepperProps {
  caseStudy: PhenomenonAppliedGuide['caseStudy'];
  onSimulateCase: () => void;
  phenomenonId: PhenomenonId;
}

export function InteractiveCaseStepper({
  caseStudy,
  onSimulateCase,
  phenomenonId,
}: InteractiveCaseStepperProps) {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const PrevChevron = isRtl ? ChevronRight : ChevronLeft;
  const NextChevron = isRtl ? ChevronLeft : ChevronRight;

  const [activeIndex, setActiveIndex] = useState(0);
  const steps = caseStudy.steps;
  const activeStep = steps[activeIndex] ?? steps[0];

  if (!activeStep) {
    return null;
  }

  const totalSteps = steps.length;

  return (
    <section
      aria-labelledby="applied-station-03-heading"
      className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="space-y-2.5">
        <div className="flex items-start gap-3">
          <span
            dir="ltr"
            className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0 mt-0.5"
          >
            03
          </span>
          <h2
            id="applied-station-03-heading"
            className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
          >
            {isRtl
              ? 'دراسة حالة نموذجية خطوة بخطوة'
              : 'Step-by-Step Worked Case Study'}
          </h2>
        </div>

        <p className="inline-block rounded-[4px] bg-[var(--color-surface-muted)]/75 border border-[var(--color-border)] px-3 py-1.5 text-[13px] font-medium text-[var(--color-text-secondary)]">
          <strong className="block text-[var(--color-text-primary)]">
            {caseStudy.title[language]}
          </strong>
          {caseStudy.contextNote[language]}
        </p>
      </div>

      {/* Interactive Horizontal 5-Step Bar */}
      <div
        role="tablist"
        aria-label={isRtl ? 'خطوات دراسة الحالة' : 'Case study steps'}
        className="flex flex-wrap items-center gap-2"
      >
        {steps.map((step, index) => {
          const isCurrent = index === activeIndex;
          const isCompleted = index < activeIndex;
          const label = (step.shortLabel ?? step.title)[language];

          return (
            <button
              key={step.stepNumber}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setActiveIndex(index)}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-[4px] border text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
                isCurrent
                  ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-text-inverted)]'
                  : isCompleted
                    ? 'bg-[var(--color-secondary-soft)]/75 border-[var(--color-secondary)]/45 text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)]'
                    : 'bg-[var(--color-surface-muted)]/60 border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]'
              }`}
            >
              {isCompleted && (
                <Check size={14} strokeWidth={2.25} aria-hidden="true" />
              )}
              <BidiText text={label} isRtl={isRtl} />
            </button>
          );
        })}
      </div>

      {/* Active Step Stage Card */}
      <article
        aria-live="polite"
        className="rounded-[8px] bg-[var(--color-surface-muted)]/40 border border-[var(--color-border)] p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[var(--color-border)]/80">
          <div className="flex items-baseline gap-2.5">
            <span
              dir="ltr"
              className="inline-flex items-center justify-center px-2 py-0.5 rounded-[2px] bg-[var(--color-primary-soft)] border border-[var(--color-primary-line)] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0"
            >
              {activeStep.stepNumber}
            </span>
            <h3 className="tds-font-display text-[18px] sm:text-[19px] font-semibold text-[var(--color-text-primary)]">
              {activeStep.title[language]}
            </h3>
          </div>

          {activeStep.referenceIds && activeStep.referenceIds.length > 0 && (
            <div className="flex items-center gap-0.5">
              {activeStep.referenceIds.map((refId) => (
                <FootnoteCitation
                  key={refId}
                  refId={refId}
                  phenomenonId={phenomenonId}
                />
              ))}
            </div>
          )}
        </div>

        <p
          className={`text-[15px] text-[var(--color-text-primary)] max-w-[66ch] ${
            isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
          }`}
        >
          <BidiText text={activeStep.content[language]} isRtl={isRtl} />
        </p>

        {activeStep.stepNumber === caseStudy.chart.stepNumber && (
          <GapChart chart={caseStudy.chart} />
        )}

        {/* Archival Sample Excerpt */}
        {activeStep.exampleBox && (
          <div className="bg-[var(--color-surface)] border-s-2 border-[var(--color-ochre)] rounded-e-[4px] px-4 py-3 border-y border-e border-[var(--color-border)]">
            <p
              className={`text-[14px] text-[var(--color-text-primary)] max-w-[66ch] ${
                isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
              }`}
            >
              <BidiText text={activeStep.exampleBox[language]} isRtl={isRtl} />
            </p>
          </div>
        )}

        {/* Step Navigation Row */}
        <div className="pt-2 border-t border-[var(--color-border)]/80 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[13.5px] font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
          >
            <PrevChevron size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{isRtl ? 'السابق' : 'Previous'}</span>
          </button>

          <span
            dir="ltr"
            className="tds-font-mono tds-tabular-nums text-[12.5px] font-semibold text-[var(--color-text-secondary)]"
          >
            {activeIndex + 1} / {totalSteps}
          </span>

          <button
            type="button"
            disabled={activeIndex === totalSteps - 1}
            onClick={() =>
              setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1))
            }
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-[4px] border border-[var(--color-primary)] bg-[var(--color-primary)] text-[13.5px] font-medium text-[var(--color-text-inverted)] hover:bg-[var(--color-primary-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
          >
            <span>{isRtl ? 'الخطوة التالية' : 'Next Step'}</span>
            <NextChevron size={16} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </article>

      {/* Live Lab Bridge Strip */}
      <div className="rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[14.5px] leading-[1.65] font-medium text-[var(--color-text-primary)] max-w-[52ch]">
          {isRtl
            ? 'افتح المختبر بإعدادات قريبة من هذه الحالة، وراقب كيف تنشأ فجوة من النوع نفسه:'
            : 'Open the lab with settings close to this case and watch the same kind of gap emerge:'}
        </p>

        <button
          type="button"
          onClick={onSimulateCase}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[4px] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-[var(--color-text-inverted)] text-[14px] font-medium transition-colors cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
        >
          <FlaskConical size={17} strokeWidth={1.75} aria-hidden="true" />
          <span>
            {isRtl
              ? 'طبّق معطيات الحالة في المختبر التفاعلي'
              : 'Simulate This Case in the Interactive Lab'}
          </span>
          <ForwardArrow size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
