import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { scrollBehavior } from '../utils/motion';
import { APPLIED_GUIDES } from '../data/phenomena';
import { EXPERIMENTS, getPillarRoute } from '../data/experiments';
import type { PhenomenonId } from '../types/phenomenon';
import { getReferencesByPhenomenon } from '../data/references';
import { FootnoteCitation } from '../components/phenomenon/FootnoteCitation';
import { BidiText as BidiInlineText } from '../components/common/BidiText';
import { DraftTransformerCard } from '../components/phenomenon/applied/DraftTransformerCard';
import { OperationalizationInspector } from '../components/phenomenon/applied/OperationalizationInspector';
import { InteractiveCaseStepper } from '../components/phenomenon/applied/InteractiveCaseStepper';
import { useActiveSection } from '../components/phenomenon/useActiveSection';
import { ReadingDock } from '../components/phenomenon/ReadingDock';
import { ThesisWorksheet } from '../components/phenomenon/applied/ThesisWorksheet';

const APPLIED_SECTIONS = [
  'contrasts',
  'matrix',
  'case-study',
  'worksheet',
  'checklist',
] as const;
type AppliedSectionId = (typeof APPLIED_SECTIONS)[number];

export function AppliedGuidePage({
  phenomenonId,
}: {
  phenomenonId: PhenomenonId;
}) {
  const { language, navigate } = usePlatform();
  const guide = APPLIED_GUIDES[phenomenonId];
  const experiment = EXPERIMENTS[phenomenonId];
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const proseLeadClass = isRtl ? 'leading-[1.85]' : 'leading-[1.7]';
  const refsCount = getReferencesByPhenomenon(phenomenonId).length;

  const activeSection = useActiveSection(APPLIED_SECTIONS, 'applied-section-');
  const [checkedIds, setCheckedIds] = useState<Set<string>>(() => new Set());

  const outlineItems: Array<{
    id: AppliedSectionId;
    number: string;
    label: string;
  }> = isRtl
    ? [
        { id: 'contrasts', number: '01', label: 'التمييز المنهجي' },
        { id: 'matrix', number: '02', label: 'مصفوفة التحويل الإجرائي' },
        { id: 'case-study', number: '03', label: 'دراسة الحالة النموذجية' },
        { id: 'worksheet', number: '04', label: 'ورقة عمل رسالتك' },
        { id: 'checklist', number: '05', label: 'قائمة التحقق الذاتي' },
      ]
    : [
        { id: 'contrasts', number: '01', label: 'Methodological Contrast' },
        { id: 'matrix', number: '02', label: 'Operationalization Matrix' },
        { id: 'case-study', number: '03', label: 'Worked Case Study' },
        { id: 'worksheet', number: '04', label: 'Your Thesis Worksheet' },
        { id: 'checklist', number: '05', label: 'Self-Check Checklist' },
      ];

  const studyPathSteps = experiment.pillars.map((pillar, index) => ({
    number: `0${index + 1}`,
    label: pillar.label[language],
    route: pillar.route,
    isCurrent: pillar.id === 'applied',
  }));

  const scrollToSection = (sectionId: AppliedSectionId) => {
    const target = document.getElementById(`applied-section-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    }
  };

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

  const handleSimulateCase = () => {
    if (guide.caseStudy.labPreset) {
      navigate('exp01-investigate', {
        investigatePreset: guide.caseStudy.labPreset,
      });
      return;
    }
    navigate(getPillarRoute(experiment, 'lab'), {
      labState: guide.caseStudy.labState,
    });
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full max-w-full overflow-x-clip focus:outline-none"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10">
        {/* Editorial Masthead Header */}
        <header className="max-w-[920px] space-y-4 pb-6 border-b border-[var(--color-border)]">
          <p className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] uppercase text-start">
            {isRtl
              ? `الدراسة ${experiment.number} · الدليل التطبيقي`
              : `PHENOMENON ${experiment.number} · APPLIED RESEARCH GUIDE`}
          </p>

          <h1 className="tds-font-display tds-type-h1 text-[var(--color-text-primary)] flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {isRtl ? (
              <>
                <span>الدليل التطبيقي الإجرائي — {experiment.title.ar}</span>
                <bdi
                  dir="ltr"
                  className="inline-block tds-font-en-editorial text-[24px] sm:text-[30px] font-normal text-[var(--color-text-secondary)]"
                >
                  ({experiment.title.en})
                </bdi>
              </>
            ) : (
              <span>Operational Applied Guide — {experiment.title.en}</span>
            )}
          </h1>

          <p className="tds-type-body-lg text-[var(--color-text-secondary)] max-w-[68ch]">
            {guide.subtitle[language]}
          </p>

          {/* Problem Framing Callout */}
          <aside className="border-s-[3px] border-[var(--color-secondary)] bg-[var(--color-surface)] border-y border-e border-[var(--color-border)] rounded-e-[4px] px-5 py-4 max-w-[68ch]">
            <p className={`text-[15px] ${proseLeadClass} text-[var(--color-text-primary)]`}>
              <BidiInlineText
                text={guide.problemFraming[language]}
                isRtl={isRtl}
              />
            </p>
          </aside>
        </header>

        <ReadingDock
          items={outlineItems}
          activeId={activeSection}
          label={isRtl ? 'أقسام الدليل التطبيقي' : 'Applied guide sections'}
          onJump={(id) => scrollToSection(id as AppliedSectionId)}
        />

        {/* Two-Column Desktop Layout */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          {/* Desktop Sticky Section Outline */}
          <aside className="hidden lg:block lg:w-[270px] shrink-0 sticky top-[80px] space-y-5">
            <nav
              aria-label={
                isRtl ? 'أقسام الدليل التطبيقي' : 'Applied guide sections'
              }
              className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 space-y-3"
            >
              <div className="text-[12px] font-semibold tracking-[0.02em] text-[var(--color-text-muted)]">
                {isRtl ? 'محاور الدليل التطبيقي' : 'Guide Modules'}
              </div>
              <ul className="space-y-1">
                {outlineItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`w-full text-start px-2.5 py-2 rounded-[4px] text-[13px] flex items-baseline gap-2.5 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
                          isActive
                            ? 'bg-[var(--color-primary-soft)]/70 text-[var(--color-primary)] font-semibold'
                            : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]/60 hover:text-[var(--color-text-primary)]'
                        }`}
                      >
                        <span
                          dir="ltr"
                          className="tds-font-mono tds-tabular-nums text-[11.5px] shrink-0"
                        >
                          {item.number}
                        </span>
                        <span className="leading-[1.45]">{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Academic Study Path Card */}
            <div className="rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4 space-y-3">
              <div className="text-[12px] font-semibold text-[var(--color-text-primary)]">
                {isRtl ? 'مسار الدراسة الأكاديمية' : 'Academic Study Path'}
              </div>
              <ol className="space-y-2">
                {studyPathSteps.map((step) => (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => navigate(step.route)}
                      className={`w-full text-start flex items-center gap-2.5 text-[12.5px] py-1 px-1.5 rounded-[4px] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
                        step.isCurrent
                          ? 'text-[var(--color-primary)] font-semibold'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                      }`}
                    >
                      <span
                        dir="ltr"
                        className="tds-font-mono tds-tabular-nums text-[11.5px] font-semibold"
                      >
                        {step.number}
                      </span>
                      <span aria-hidden="true" className="text-[var(--color-text-muted)]">
                        ·
                      </span>
                      <span>{step.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Main Content Column */}
          <div className="min-w-0 w-full flex-1 space-y-12 max-w-[1060px]">
            <div
              id="applied-section-contrasts"
              className="scroll-mt-[140px] space-y-3"
            >
              <DraftTransformerCard contrasts={guide.contrasts} />
              <p className="px-1 text-[13px] text-[var(--color-text-secondary)]">
                {isRtl
                  ? 'أرقام النماذج افتراضية؛ الغرض منها إظهار شكل الصياغة الجيدة.'
                  : 'Figures in the sample drafts are invented; they show the shape of good reporting.'}
              </p>
            </div>

            <div
              id="applied-section-matrix"
              className="scroll-mt-[140px] space-y-3"
            >
              <OperationalizationInspector
                rows={guide.operationalizationMatrix}
                phenomenonId={phenomenonId}
              />
              <details className="group">
                <summary className="min-h-11 cursor-pointer rounded-[4px] px-1 py-2.5 text-[14px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)]">
                  {isRtl
                    ? 'عرض المصفوفة كاملة في جدول واحد'
                    : 'Show the whole matrix as one table'}
                </summary>
              <div className="w-full max-w-full overflow-x-auto rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)]">
                <table className="w-full min-w-[720px] text-start border-collapse">
                  <thead>
                    <tr className="bg-[var(--color-surface-muted)] border-b border-[var(--color-border)]">
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[var(--color-text-primary)] text-start w-[24%]"
                      >
                        {isRtl ? 'المفهوم النظري' : 'Theoretical Concept'}
                      </th>
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[var(--color-text-primary)] text-start w-[28%] border-s border-[var(--color-border)]"
                      >
                        {isRtl ? 'التعريف الإجرائي' : 'Operational Definition'}
                      </th>
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[var(--color-primary)] text-start w-[25%] border-s border-[var(--color-border)]"
                      >
                        {isRtl
                          ? 'مؤشرات القياس الرقمية'
                          : 'Measurable Digital Indicators'}
                      </th>
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[var(--color-secondary)] text-start w-[23%] border-s border-[var(--color-border)]"
                      >
                        {isRtl
                          ? 'أداة الجمع والتحليل'
                          : 'Collection & Analysis Tool'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-divider)]">
                    {guide.operationalizationMatrix.map((row) => (
                      <tr key={row.id} className="align-top">
                        <td className="p-4 space-y-1.5">
                          <div className="text-[14px] font-semibold text-[var(--color-text-primary)] leading-[1.55]">
                            <BidiInlineText
                              text={row.concept[language]}
                              isRtl={isRtl}
                            />
                          </div>
                          {row.referenceIds && row.referenceIds.length > 0 && (
                            <div className="flex flex-wrap items-center gap-0.5 pt-0.5">
                              {row.referenceIds.map((refId) => (
                                <FootnoteCitation
                                  key={refId}
                                  refId={refId}
                                  phenomenonId={phenomenonId}
                                />
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="p-4 border-s border-[var(--color-divider)] text-[13.5px] leading-[1.65] text-[var(--color-text-primary)]">
                          <BidiInlineText
                            text={row.operationalDefinition[language]}
                            isRtl={isRtl}
                          />
                        </td>
                        <td className="p-4 border-s border-[var(--color-divider)] text-[13.5px] leading-[1.65] text-[var(--color-text-secondary)]">
                          <BidiInlineText
                            text={row.measurableIndicators[language]}
                            isRtl={isRtl}
                          />
                        </td>
                        <td className="p-4 border-s border-[var(--color-divider)] text-[13.5px] leading-[1.65] text-[var(--color-text-secondary)]">
                          <BidiInlineText
                            text={row.collectionMethod[language]}
                            isRtl={isRtl}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </details>
            </div>

            <div id="applied-section-case-study" className="scroll-mt-[140px]">
              <InteractiveCaseStepper
                caseStudy={guide.caseStudy}
                onSimulateCase={handleSimulateCase}
                phenomenonId={phenomenonId}
              />
            </div>

            <div id="applied-section-worksheet" className="scroll-mt-[140px]">
              <ThesisWorksheet
                phenomenonId={phenomenonId}
                worksheet={guide.worksheet}
              />
            </div>

            {/* Section 05 — Interactive Self-Check Checklist */}
            <section
              id="applied-section-checklist"
              aria-labelledby="applied-heading-checklist"
              className="scroll-mt-[140px] pt-8 border-t border-[var(--color-divider)] space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 max-w-[68ch]">
                <div className="space-y-1.5">
                  <span
                    dir="ltr"
                    className="block tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)]"
                  >
                    05
                  </span>
                  <h2
                    id="applied-heading-checklist"
                    className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
                  >
                    {isRtl
                      ? 'قائمة التحقق الذاتي قبل تسليم الجانب التطبيقي'
                      : 'Self-Check Checklist Before Submitting'}
                  </h2>
                </div>

                <div
                  dir="ltr"
                  aria-live="polite"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono tds-tabular-nums text-[13px] font-semibold text-[var(--color-text-primary)] self-start sm:self-auto shrink-0"
                >
                  <span className={isChecklistComplete ? 'text-[var(--color-secondary)]' : 'text-[var(--color-primary)]'}>
                    {checkedCount} / {totalChecklist}
                  </span>
                </div>
              </div>

              <div className="space-y-3 max-w-[68ch]">
                {guide.checklist.map((item) => {
                  const isChecked = checkedIds.has(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-3.5 min-h-[48px] p-4 rounded-[6px] border transition-colors cursor-pointer select-none ${
                        isChecked
                          ? 'bg-[var(--color-secondary-soft)]/55 border-[var(--color-secondary)]/50'
                          : 'bg-[var(--color-surface)] border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]/40'
                      }`}
                    >
                      <span className="relative flex items-center justify-center w-5 h-5 mt-0.5 shrink-0">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleChecklistItem(item.id)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded-[3px] border flex items-center justify-center transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-[var(--color-info)] peer-focus-visible:outline-offset-2 ${
                            isChecked
                              ? 'bg-[var(--color-secondary)] border-[var(--color-secondary)] text-[var(--color-text-inverted)]'
                              : 'bg-[var(--color-surface)] border-[var(--color-border)] text-transparent'
                          }`}
                        >
                          <Check size={14} strokeWidth={2.25} />
                        </span>
                      </span>

                      <span className="space-y-1 min-w-0">
                        <span className="block text-[15px] font-semibold leading-[1.55] text-[var(--color-text-primary)]">
                          <BidiInlineText
                            text={item.criterion[language]}
                            isRtl={isRtl}
                          />
                        </span>
                        <span className="block text-[13px] leading-[1.6] text-[var(--color-text-secondary)]">
                          <BidiInlineText
                            text={item.explanation[language]}
                            isRtl={isRtl}
                          />
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>

              {isChecklistComplete && (
                <div
                  role="status"
                  aria-live="polite"
                  className="max-w-[68ch] rounded-[6px] bg-[var(--color-secondary-soft)] border border-[var(--color-secondary)]/50 p-4 flex items-center gap-3 text-[14.5px] font-medium text-[var(--color-text-primary)]"
                >
                  <Check
                    size={18}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="text-[var(--color-secondary)] shrink-0"
                  />
                  <span>
                    {isRtl
                      ? 'غطّيت المعايير الإجرائية الأساسية. الخطوة التالية: اعرض الفصل على مشرفك.'
                      : 'You have covered the core operational criteria. Next step: show the chapter to your supervisor.'}
                  </span>
                </div>
              )}
            </section>

            {/* Bottom Handoff Card */}
            <section
              aria-labelledby="applied-handoff-heading"
              className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-6 space-y-4 shadow-[var(--shadow-card)] max-w-[68ch]"
            >
              <div className="space-y-1.5">
                <p className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] uppercase text-start">
                  {isRtl ? 'المراجع والخطوات التالية' : 'SOURCES & NEXT STEPS'}
                </p>
                <h2
                  id="applied-handoff-heading"
                  className="tds-font-display text-[21px] font-semibold text-[var(--color-text-primary)]"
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
                      referencesFilter: { phenomenon: phenomenonId },
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-[var(--color-text-inverted)] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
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
                  onClick={() => navigate(getPillarRoute(experiment, 'theory'))}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] active:bg-[var(--color-secondary-active)] bg-transparent text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
                >
                  <span>
                    {isRtl
                      ? `العودة إلى ${experiment.number}.1 · التأصيل النظري`
                      : `Back to ${experiment.number}.1 · Theoretical Framework`}
                  </span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
