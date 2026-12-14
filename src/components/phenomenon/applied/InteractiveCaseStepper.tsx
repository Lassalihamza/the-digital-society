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
import type { PhenomenonAppliedGuide } from '../../../types/phenomenon';
import { BidiText } from '../../common/BidiText';
import { FootnoteCitation } from '../FootnoteCitation';

interface InteractiveCaseStepperProps {
  caseStudy: PhenomenonAppliedGuide['caseStudy'];
  onSimulateCase: () => void;
}

export function InteractiveCaseStepper({
  caseStudy,
  onSimulateCase,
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
      className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="space-y-2.5">
        <div className="flex items-start gap-3">
          <span
            dir="ltr"
            className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[#EAE5DA] border border-[#D5CEC0] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[#94432E] shrink-0 mt-0.5"
          >
            03
          </span>
          <h2
            id="applied-station-03-heading"
            className="tds-font-display tds-type-h2 text-[#292A26]"
          >
            {isRtl
              ? 'دراسة حالة نموذجية خطوة بخطوة'
              : 'Step-by-Step Worked Case Study'}
          </h2>
        </div>

        <p className="inline-block rounded-[4px] bg-[#EAE5DA]/75 border border-[#D5CEC0] px-3 py-1.5 text-[13px] font-medium text-[#5D6058]">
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
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-[4px] border text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                isCurrent
                  ? 'bg-[#94432E] border-[#94432E] text-[#FFFCF6]'
                  : isCompleted
                    ? 'bg-[#E2E8DA]/75 border-[#5E6C52]/45 text-[#5E6C52] hover:bg-[#E2E8DA]'
                    : 'bg-[#EAE5DA]/60 border-[#D5CEC0] text-[#5D6058] hover:bg-[#EAE5DA]'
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
        className="rounded-[8px] bg-[#EAE5DA]/40 border border-[#D5CEC0] p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#D5CEC0]/80">
          <div className="flex items-baseline gap-2.5">
            <span
              dir="ltr"
              className="inline-flex items-center justify-center px-2 py-0.5 rounded-[2px] bg-[#F5E7E2] border border-[#D9B7AC] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[#94432E] shrink-0"
            >
              {activeStep.stepNumber}
            </span>
            <h3 className="tds-font-display text-[18px] sm:text-[19px] font-semibold text-[#292A26]">
              {activeStep.title[language]}
            </h3>
          </div>

          {activeStep.referenceIds && activeStep.referenceIds.length > 0 && (
            <div className="flex items-center gap-0.5">
              {activeStep.referenceIds.map((refId) => (
                <FootnoteCitation
                  key={refId}
                  refId={refId}
                  phenomenonId="majority-illusion"
                />
              ))}
            </div>
          )}
        </div>

        <p
          className={`text-[15px] text-[#292A26] max-w-[66ch] ${
            isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
          }`}
        >
          <BidiText text={activeStep.content[language]} isRtl={isRtl} />
        </p>

        {/* Visual Mini-Chart exclusively inside Step 04 (Analysis) */}
        {activeStep.stepNumber === '04' && (
          <div className="rounded-[6px] bg-[#FBF9F4] border border-[#D5CEC0] p-3 sm:p-4">
            <div dir="ltr" className="w-full max-w-[540px] mx-auto">
              <svg
                viewBox="0 0 520 150"
                className="w-full max-w-full h-auto block"
                role="img"
                aria-label={
                  isRtl
                    ? 'مقارنة الظهور عبر قادة الرأي 71% مقابل التأييد العادي 18% بفجوة إدراك +53%'
                    : 'Comparison of Central Account Visibility (71%) vs. Baseline Support (18%), +53% Perception Gap'
                }
              >
                {/* Label 1 */}
                <text
                  x="16"
                  y="24"
                  fill="#292A26"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  {isRtl
                    ? 'الظهور عبر الحسابات المركزية (قادة الرأي)'
                    : 'Visibility via Central Accounts (Opinion Leaders)'}
                </text>

                {/* Track 1 & Bar 1 (71%) */}
                <rect
                  x="16"
                  y="32"
                  width="320"
                  height="22"
                  rx="3"
                  fill="#EAE5DA"
                />
                <rect
                  x="16"
                  y="32"
                  width="227"
                  height="22"
                  rx="3"
                  fill="#94432E"
                />
                <rect
                  x="237"
                  y="32"
                  width="6"
                  height="22"
                  rx="1"
                  fill="#A87528"
                />
                <text
                  x="252"
                  y="47.5"
                  fill="#94432E"
                  fontSize="13"
                  fontWeight="700"
                >
                  71%
                </text>

                {/* Label 2 */}
                <text
                  x="16"
                  y="86"
                  fill="#292A26"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  {isRtl
                    ? 'التأييد في العينة العشوائية العادية'
                    : 'Support in Ordinary Baseline Sample'}
                </text>

                {/* Track 2 & Bar 2 (18%) */}
                <rect
                  x="16"
                  y="94"
                  width="320"
                  height="22"
                  rx="3"
                  fill="#EAE5DA"
                />
                <rect
                  x="16"
                  y="94"
                  width="58"
                  height="22"
                  rx="3"
                  fill="#5E6C52"
                />
                <text
                  x="84"
                  y="109.5"
                  fill="#5E6C52"
                  fontSize="13"
                  fontWeight="700"
                >
                  18%
                </text>

                {/* Bracket Connecting Both Bars */}
                <path
                  d="M 346 43 L 360 43 L 360 105 L 346 105"
                  fill="none"
                  stroke="#A87528"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Perception Gap Callout */}
                <rect
                  x="372"
                  y="46"
                  width="134"
                  height="56"
                  rx="5"
                  fill="#F5E7E2"
                  stroke="#D9B7AC"
                  strokeWidth="1.25"
                />
                <text
                  x="439"
                  y="70"
                  textAnchor="middle"
                  fill="#94432E"
                  fontSize="15"
                  fontWeight="700"
                >
                  +53%
                </text>
                <text
                  x="439"
                  y="89"
                  textAnchor="middle"
                  fill="#292A26"
                  fontSize="10.5"
                  fontWeight="600"
                >
                  {isRtl ? 'فجوة الإدراك (Gap)' : 'Perception Gap'}
                </text>

                {/* Subtle scale note */}
                <text
                  x="16"
                  y="138"
                  fill="#686A62"
                  fontSize="9.5"
                >
                  {isRtl
                    ? 'مقارنة طبقتي العينة في دراسة الحالة (0% – 100%)'
                    : 'Case-study two-layer comparison (0% – 100% scale)'}
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* Archival Sample Excerpt */}
        {activeStep.exampleBox && (
          <div className="bg-[#FBF9F4] border-s-2 border-[#A87528] rounded-e-[4px] px-4 py-3 border-y border-e border-[#D5CEC0]">
            <p
              className={`text-[14px] text-[#292A26] max-w-[66ch] ${
                isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
              }`}
            >
              <BidiText text={activeStep.exampleBox[language]} isRtl={isRtl} />
            </p>
          </div>
        )}

        {/* Step Navigation Row */}
        <div className="pt-2 border-t border-[#D5CEC0]/80 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-[4px] border border-[#D5CEC0] bg-[#FBF9F4] text-[13.5px] font-medium text-[#292A26] hover:bg-[#EAE5DA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
          >
            <PrevChevron size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{isRtl ? 'السابق' : 'Previous'}</span>
          </button>

          <span
            dir="ltr"
            className="tds-font-mono tds-tabular-nums text-[12.5px] font-semibold text-[#5D6058]"
          >
            Step {activeIndex + 1} / {totalSteps}
          </span>

          <button
            type="button"
            disabled={activeIndex === totalSteps - 1}
            onClick={() =>
              setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1))
            }
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-[4px] border border-[#94432E] bg-[#94432E] text-[13.5px] font-medium text-[#FFFCF6] hover:bg-[#7F3929] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
          >
            <span>{isRtl ? 'الخطوة التالية' : 'Next Step'}</span>
            <NextChevron size={16} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </article>

      {/* Live Lab Bridge Strip */}
      <div className="rounded-[8px] bg-[#EAE5DA] border border-[#D5CEC0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[14.5px] leading-[1.65] font-medium text-[#292A26] max-w-[52ch]">
          {isRtl
            ? 'شاهد كيف تنتج هذه الفجوة حيّاً داخل الشبكة التفاعلية:'
            : 'Watch this exact visibility gap unfold live inside the network lab:'}
        </p>

        <button
          type="button"
          onClick={onSimulateCase}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[4px] bg-[#94432E] hover:bg-[#7F3929] active:bg-[#6E3023] text-[#FFFCF6] text-[14px] font-medium transition-colors cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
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
