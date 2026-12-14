import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { MAJORITY_ILLUSION_APPLIED_GUIDE } from '../data/phenomena/majorityIllusion';
import { getReferencesByPhenomenon } from '../data/references';
import { BidiText } from '../components/common/BidiText';
import { DraftTransformerCard } from '../components/phenomenon/applied/DraftTransformerCard';
import { OperationalizationInspector } from '../components/phenomenon/applied/OperationalizationInspector';
import { InteractiveCaseStepper } from '../components/phenomenon/applied/InteractiveCaseStepper';

export function AppliedGuidePage() {
  const { language, navigate } = usePlatform();
  const guide = MAJORITY_ILLUSION_APPLIED_GUIDE;
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const refsCount = getReferencesByPhenomenon('majority-illusion').length;

  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());

  const toggleChecklistItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const checkedCount = checkedIds.size;
  const totalChecklist = guide.checklist.length;
  const isChecklistComplete = checkedCount === totalChecklist;
  const progressWidthClass =
    checkedCount === 0
      ? 'w-0'
      : checkedCount === 1
        ? 'w-1/5'
        : checkedCount === 2
          ? 'w-2/5'
          : checkedCount === 3
            ? 'w-3/5'
            : checkedCount === 4
              ? 'w-4/5'
              : 'w-full';

  const handleSimulateCase = () => {
    navigate('exp01-investigate', {
      investigatePreset: guide.caseStudy.labPreset,
    });
  };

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
            03 · APPLIED RESEARCH WORKSHOP · METHODOLOGY
          </p>

          <h1 className="tds-font-display tds-type-h1 text-[#292A26]">
            {isRtl ? (
              <span>كيف تطبّق «وهم الأغلبية» في بحثك؟</span>
            ) : (
              <span>How to Apply &quot;Majority Illusion&quot; in Research</span>
            )}
          </h1>

          <p
            className={`text-[16px] sm:text-[17px] text-[#5D6058] max-w-[62ch] ${
              isRtl ? 'leading-[1.85]' : 'leading-[1.65]'
            }`}
          >
            {guide.subtitle[language]}
          </p>
        </header>

        {/* Station 01: Interactive Draft Transformer — Before & After */}
        <DraftTransformerCard contrasts={guide.contrasts} />

        {/* Station 02: Operationalization Inspector */}
        <OperationalizationInspector rows={guide.operationalizationMatrix} />

        {/* Station 03: Interactive 5-Step Case Study + Lab Bridge */}
        <InteractiveCaseStepper
          caseStudy={guide.caseStudy}
          onSimulateCase={handleSimulateCase}
        />

        {/* Station 04: Quick Self-Check Card & Bottom Handoff */}
        <div className="space-y-6">
          {/* Compact Interactive Self-Check Card */}
          <section
            aria-labelledby="applied-station-04-heading"
            className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    dir="ltr"
                    className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[#EAE5DA] border border-[#D5CEC0] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[#94432E] shrink-0 mt-0.5"
                  >
                    04
                  </span>
                  <h2
                    id="applied-station-04-heading"
                    className="tds-font-display tds-type-h2 text-[#292A26]"
                  >
                    {isRtl
                      ? 'قائمة التحقق السريعة قبل التسليم'
                      : 'Quick Pre-Submission Self-Check'}
                  </h2>
                </div>

                <div
                  dir="ltr"
                  aria-live="polite"
                  className="inline-flex items-center px-3 py-1 rounded-[4px] bg-[#EAE5DA] border border-[#D5CEC0] tds-font-mono tds-tabular-nums text-[13px] font-semibold shrink-0"
                >
                  <span
                    className={
                      isChecklistComplete ? 'text-[#5E6C52]' : 'text-[#94432E]'
                    }
                  >
                    {checkedCount} / {totalChecklist}
                  </span>
                </div>
              </div>

              {/* Live X / 5 Progress Bar */}
              <div
                aria-hidden="true"
                className="w-full h-2 rounded-full bg-[#E2DCCE] overflow-hidden"
              >
                <div
                  className={`h-full bg-[#5E6C52] transition-all duration-300 ${progressWidthClass}`}
                />
              </div>
            </div>

            <div className="space-y-2.5">
              {guide.checklist.map((item) => {
                const isChecked = checkedIds.has(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex items-center gap-3.5 min-h-[46px] px-4 py-3 rounded-[6px] border transition-colors cursor-pointer select-none ${
                      isChecked
                        ? 'bg-[#E2E8DA]/60 border-[#5E6C52]/50'
                        : 'bg-[#EAE5DA]/35 border-[#D5CEC0] hover:bg-[#EAE5DA]/65'
                    }`}
                  >
                    <span className="relative flex items-center justify-center w-5 h-5 shrink-0">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleChecklistItem(item.id)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-[3px] border flex items-center justify-center transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-[#496878] peer-focus-visible:outline-offset-2 ${
                          isChecked
                            ? 'bg-[#5E6C52] border-[#5E6C52] text-[#FFFCF6]'
                            : 'bg-[#FFFCF6] border-[#D5CEC0] text-transparent'
                        }`}
                      >
                        <Check size={14} strokeWidth={2.25} />
                      </span>
                    </span>

                    <span className="text-[14.5px] font-medium leading-[1.55] text-[#292A26] min-w-0">
                      <BidiText text={item.criterion[language]} isRtl={isRtl} />
                    </span>
                  </label>
                );
              })}
            </div>

            {isChecklistComplete && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[6px] bg-[#E2E8DA] border border-[#5E6C52]/50 p-4 flex items-center gap-3 text-[14.5px] font-medium text-[#292A26]"
              >
                <Check
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="text-[#5E6C52] shrink-0"
                />
                <span>
                  {isRtl
                    ? 'فصلك التطبيقي مستوفٍ للمعايير الإجرائية الأساسية وجاهز للمراجعة الأكاديمية.'
                    : 'Your applied chapter meets core operational standards and is ready for academic review.'}
                </span>
              </div>
            )}
          </section>

          {/* Bottom Handoff Strip */}
          <section
            aria-labelledby="applied-handoff-heading"
            className="rounded-[8px] bg-[#EAE5DA] border border-[#D5CEC0] p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1">
              <p
                dir="ltr"
                className="tds-font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#94432E] uppercase text-start"
              >
                SOURCES &amp; NEXT STEPS
              </p>
              <h2
                id="applied-handoff-heading"
                className="tds-font-display text-[20px] sm:text-[22px] font-semibold text-[#292A26]"
              >
                {isRtl
                  ? 'استكمل التوثيق المرجعي أو راجع التأصيل النظري'
                  : 'Explore Verified Sources or Revisit Theory'}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  navigate('references', {
                    referencesFilter: { phenomenon: 'majority-illusion' },
                  })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-[4px] bg-[#94432E] hover:bg-[#7F3929] active:bg-[#6E3023] text-[#FFFCF6] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
              >
                <BookOpen size={17} strokeWidth={1.75} aria-hidden="true" />
                <span className="tds-tabular-nums">
                  {isRtl
                    ? `استكشف قاعدة المصادر والمراجع (${refsCount})`
                    : `Browse Academic References (${refsCount})`}
                </span>
                <ForwardArrow
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => navigate('exp01-theory')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-[4px] border border-[#5E6C52] text-[#5E6C52] hover:bg-[#E2E8DA] active:bg-[#D4DDCE] bg-[#FBF9F4] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
              >
                <span>
                  {isRtl
                    ? 'العودة إلى 01 · التأصيل النظري'
                    : 'Back to 01 · Theoretical Framework'}
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
