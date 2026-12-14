import { Fragment, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  FlaskConical,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { MAJORITY_ILLUSION_APPLIED_GUIDE } from '../data/phenomena/majorityIllusion';
import { getReferencesByPhenomenon } from '../data/references';
import { FootnoteCitation } from '../components/phenomenon/FootnoteCitation';

type AppliedSectionId = 'contrasts' | 'matrix' | 'case-study' | 'checklist';

const LTR_TOKEN_REGEX =
  /(\([A-Za-z][A-Za-z0-9\s/&+\-–<>.,%]*\)|[A-Za-z][A-Za-z0-9\-–/]*(?:\s+(?:&\s+)?[A-Za-z][A-Za-z0-9\-–/]*)*(?:\s*\(\d{4}\))?|(?:[<>≤≥+\-−]\s*)?\d+(?:[.,]\d+)?%?k?)/g;

function BidiInlineText({
  text,
  isRtl,
}: {
  text: string;
  isRtl: boolean;
}) {
  if (!isRtl) {
    return <>{text}</>;
  }

  const parts: Array<{ value: string; isLtr: boolean }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LTR_TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    const token = match[0];
    if (idx > lastIndex) {
      parts.push({ value: text.slice(lastIndex, idx), isLtr: false });
    }
    parts.push({ value: token, isLtr: true });
    lastIndex = idx + token.length;
  }

  if (lastIndex < text.length) {
    parts.push({ value: text.slice(lastIndex), isLtr: false });
  }

  return (
    <>
      {parts.map((part, index) =>
        part.isLtr ? (
          <bdi key={index} dir="ltr" className="inline-block">
            {part.value}
          </bdi>
        ) : (
          <Fragment key={index}>{part.value}</Fragment>
        ),
      )}
    </>
  );
}

export function AppliedGuidePage() {
  const { language, navigate } = usePlatform();
  const guide = MAJORITY_ILLUSION_APPLIED_GUIDE;
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const proseLeadClass = isRtl ? 'leading-[1.85]' : 'leading-[1.7]';
  const refsCount = getReferencesByPhenomenon('majority-illusion').length;

  const [activeSection, setActiveSection] =
    useState<AppliedSectionId>('contrasts');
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
        { id: 'checklist', number: '04', label: 'قائمة التحقق الذاتي' },
      ]
    : [
        { id: 'contrasts', number: '01', label: 'Methodological Contrast' },
        { id: 'matrix', number: '02', label: 'Operationalization Matrix' },
        { id: 'case-study', number: '03', label: 'Worked Case Study' },
        { id: 'checklist', number: '04', label: 'Self-Check Checklist' },
      ];

  const studyPathSteps: Array<{
    number: string;
    label: string;
    route: 'exp01-theory' | 'exp01-discover' | 'exp01-applied';
    isCurrent?: boolean;
  }> = isRtl
    ? [
        { number: '01', label: 'التأصيل النظري', route: 'exp01-theory' },
        { number: '02', label: 'المختبر التفاعلي', route: 'exp01-discover' },
        {
          number: '03',
          label: 'الدليل التطبيقي',
          route: 'exp01-applied',
          isCurrent: true,
        },
      ]
    : [
        { number: '01', label: 'Theoretical Framework', route: 'exp01-theory' },
        { number: '02', label: 'Interactive Lab', route: 'exp01-discover' },
        {
          number: '03',
          label: 'Applied Guide',
          route: 'exp01-applied',
          isCurrent: true,
        },
      ];

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const sectionIds: AppliedSectionId[] = [
      'contrasts',
      'matrix',
      'case-study',
      'checklist',
    ];

    const sectionElements = sectionIds
      .map((id) => document.getElementById(`applied-section-${id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );
        if (visible.length > 0) {
          const id = visible[0].target.id.replace(
            'applied-section-',
            '',
          ) as AppliedSectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-140px 0px -55% 0px',
        threshold: [0, 0.25],
      },
    );

    for (const el of sectionElements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: AppliedSectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(`applied-section-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10">
        {/* Editorial Masthead Header */}
        <header className="max-w-[960px] space-y-4 pb-6 border-b border-[#D5CEC0]">
          <p
            dir="ltr"
            className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[#94432E] uppercase text-start"
          >
            PHENOMENON 01 · APPLIED RESEARCH GUIDE
          </p>

          <h1 className="tds-font-display tds-type-h1 text-[#292A26] flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {isRtl ? (
              <>
                <span>الدليل التطبيقي الإجرائي — وهم الأغلبية</span>
                <bdi
                  dir="ltr"
                  className="inline-block tds-font-en-editorial text-[24px] sm:text-[30px] font-normal text-[#5D6058]"
                >
                  (Majority Illusion)
                </bdi>
              </>
            ) : (
              <span>Operational Applied Guide — Majority Illusion</span>
            )}
          </h1>

          <p className="tds-type-body-lg text-[#5D6058] max-w-[68ch]">
            {guide.subtitle[language]}
          </p>

          {/* Problem Framing Callout */}
          <aside className="border-s-[3px] border-[#5E6C52] bg-[#FBF9F4] border-y border-e border-[#D5CEC0] rounded-e-[4px] px-5 py-4 max-w-[68ch]">
            <p className={`text-[15px] ${proseLeadClass} text-[#292A26]`}>
              <BidiInlineText
                text={guide.problemFraming[language]}
                isRtl={isRtl}
              />
            </p>
          </aside>
        </header>

        {/* Mobile Quick-Jump Strip (< lg) */}
        <nav
          aria-label={
            isRtl ? 'أقسام الدليل التطبيقي' : 'Applied guide sections'
          }
          className="lg:hidden border-b border-[#D5CEC0] pb-3 max-w-full"
        >
          <div className="flex flex-wrap items-center gap-2">
            {outlineItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-[4px] border text-[12.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                    isActive
                      ? 'bg-[#FBF9F4] border-[#94432E] text-[#94432E] font-semibold'
                      : 'bg-[#EAE5DA]/60 border-[#D5CEC0] text-[#5D6058] hover:text-[#292A26]'
                  }`}
                >
                  <span
                    dir="ltr"
                    className="tds-font-mono tds-tabular-nums me-1.5"
                  >
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Two-Column Desktop Layout */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          {/* Desktop Sticky Section Outline */}
          <aside className="hidden lg:block lg:w-[270px] shrink-0 sticky top-[132px] space-y-5">
            <nav
              aria-label={
                isRtl ? 'أقسام الدليل التطبيقي' : 'Applied guide sections'
              }
              className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-4 space-y-3"
            >
              <div className="text-[12px] font-semibold tracking-[0.02em] text-[#686A62]">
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
                        className={`w-full text-start px-2.5 py-2 rounded-[4px] text-[13px] flex items-baseline gap-2.5 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                          isActive
                            ? 'bg-[#F5E7E2]/70 text-[#94432E] font-semibold'
                            : 'text-[#5D6058] hover:bg-[#EAE5DA]/60 hover:text-[#292A26]'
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
            <div className="rounded-[8px] bg-[#EAE5DA] border border-[#D5CEC0] p-4 space-y-3">
              <div className="text-[12px] font-semibold text-[#292A26]">
                {isRtl ? 'مسار الدراسة الأكاديمية' : 'Academic Study Path'}
              </div>
              <ol className="space-y-2">
                {studyPathSteps.map((step) => (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => navigate(step.route)}
                      className={`w-full text-start flex items-center gap-2.5 text-[12.5px] py-1 px-1.5 rounded-[4px] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                        step.isCurrent
                          ? 'text-[#94432E] font-semibold'
                          : 'text-[#5D6058] hover:text-[#292A26]'
                      }`}
                    >
                      <span
                        dir="ltr"
                        className="tds-font-mono tds-tabular-nums text-[11.5px] font-semibold"
                      >
                        {step.number}
                      </span>
                      <span aria-hidden="true" className="text-[#686A62]">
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
            {/* Section 01 — Methodological Contrast */}
            <section
              id="applied-section-contrasts"
              aria-labelledby="applied-heading-contrasts"
              className="scroll-mt-[140px] space-y-6"
            >
              <div className="space-y-1.5 max-w-[68ch]">
                <span
                  dir="ltr"
                  className="block tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[#94432E]"
                >
                  01
                </span>
                <h2
                  id="applied-heading-contrasts"
                  className="tds-font-display tds-type-h2 text-[#292A26]"
                >
                  {isRtl
                    ? 'التمييز المنهجي: الكتابة النظرية المُقنّعة مقابل التحليل التطبيقي الإجرائي'
                    : 'Methodological Contrast: Past-Tense Theory vs. Operational Applied Analysis'}
                </h2>
                <p className={`text-[15px] ${proseLeadClass} text-[#5D6058]`}>
                  {isRtl
                    ? 'أربعة نماذج توضيحية تقارن بين الصياغة الشائعة غير المقبولة أكاديمياً والصياغة التطبيقية القائمة على القياس الفعلي:'
                    : 'Four concrete side-by-side contrasts comparing common non-empirical drafts against rigorous operational analysis:'}
                </p>
              </div>

              <div className="space-y-6">
                {guide.contrasts.map((pair) => (
                  <article
                    key={pair.id}
                    className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-4 sm:p-5 space-y-4 shadow-[var(--shadow-card)]"
                  >
                    <h3 className="tds-font-display text-[17px] font-semibold text-[#292A26]">
                      {pair.stage[language]}
                    </h3>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      {/* Flawed Theoretical Draft */}
                      <div className="rounded-[6px] bg-[#F5E7E2]/55 border border-[#D9B7AC] p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
                        <div className="space-y-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] bg-[#F5E7E2] border border-[#D9B7AC] text-[12px] font-semibold text-[#A43C32]">
                            {isRtl
                              ? '✗ تكرار نظري بصيغة الماضي'
                              : '✗ Past-Tense Theoretical Repetition'}
                          </span>
                          <p
                            className={`text-[14.5px] ${proseLeadClass} text-[#292A26]`}
                          >
                            <BidiInlineText
                              text={pair.flawedTheoreticalDraft[language]}
                              isRtl={isRtl}
                            />
                          </p>
                        </div>
                        <p className="text-[12.5px] leading-[1.6] text-[#A43C32] pt-2 border-t border-[#D9B7AC]/70">
                          <BidiInlineText
                            text={pair.flawedReason[language]}
                            isRtl={isRtl}
                          />
                        </p>
                      </div>

                      {/* Sound Applied Draft */}
                      <div className="rounded-[6px] bg-[#E2E8DA]/55 border border-[#5E6C52]/40 p-4 sm:p-5 space-y-2.5 flex flex-col justify-between">
                        <div className="space-y-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] bg-[#E2E8DA] border border-[#5E6C52]/40 text-[12px] font-semibold text-[#5E6C52]">
                            {isRtl
                              ? '✓ صياغة تطبيقية إجرائية'
                              : '✓ Operational Applied Analysis'}
                          </span>
                          <p
                            className={`text-[14.5px] ${proseLeadClass} text-[#292A26]`}
                          >
                            <BidiInlineText
                              text={pair.soundAppliedDraft[language]}
                              isRtl={isRtl}
                            />
                          </p>
                        </div>
                        <p className="text-[12.5px] leading-[1.6] text-[#5E6C52] font-medium pt-2 border-t border-[#5E6C52]/25">
                          <BidiInlineText
                            text={pair.appliedReason[language]}
                            isRtl={isRtl}
                          />
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 02 — Operationalization Matrix */}
            <section
              id="applied-section-matrix"
              aria-labelledby="applied-heading-matrix"
              className="scroll-mt-[140px] pt-8 border-t border-[#E2DCCE] space-y-5"
            >
              <div className="space-y-1.5 max-w-[68ch]">
                <span
                  dir="ltr"
                  className="block tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[#94432E]"
                >
                  02
                </span>
                <h2
                  id="applied-heading-matrix"
                  className="tds-font-display tds-type-h2 text-[#292A26]"
                >
                  {isRtl
                    ? 'مصفوفة التحويل الإجرائي للمفاهيم'
                    : 'Concept Operationalization Matrix'}
                </h2>
                <p className={`text-[15px] ${proseLeadClass} text-[#5D6058]`}>
                  {isRtl
                    ? 'تحوّل هذه المصفوفة كل مفهومٍ نظري إلى تعريفٍ إجرائي ومؤشرات رقمية قابلة للرصد داخل العينة، مع ربطها بمصادرها العلمية:'
                    : 'This matrix translates each theoretical construct into an operational definition, measurable digital indicators, and collection instruments:'}
                </p>
              </div>

              <div className="w-full max-w-full overflow-x-auto rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] shadow-[var(--shadow-card)]">
                <table className="w-full min-w-[720px] text-start border-collapse">
                  <thead>
                    <tr className="bg-[#EAE5DA] border-b border-[#D5CEC0]">
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[#292A26] text-start w-[24%]"
                      >
                        {isRtl ? 'المفهوم النظري' : 'Theoretical Concept'}
                      </th>
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[#292A26] text-start w-[28%] border-s border-[#D5CEC0]"
                      >
                        {isRtl ? 'التعريف الإجرائي' : 'Operational Definition'}
                      </th>
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[#94432E] text-start w-[25%] border-s border-[#D5CEC0]"
                      >
                        {isRtl
                          ? 'مؤشرات القياس الرقمية'
                          : 'Measurable Digital Indicators'}
                      </th>
                      <th
                        scope="col"
                        className="p-4 text-[13px] font-semibold text-[#5E6C52] text-start w-[23%] border-s border-[#D5CEC0]"
                      >
                        {isRtl
                          ? 'أداة الجمع والتحليل'
                          : 'Collection & Analysis Tool'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DCCE]">
                    {guide.operationalizationMatrix.map((row) => (
                      <tr key={row.id} className="align-top">
                        <td className="p-4 space-y-1.5">
                          <div className="text-[14px] font-semibold text-[#292A26] leading-[1.55]">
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
                                  phenomenonId="majority-illusion"
                                />
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="p-4 border-s border-[#E2DCCE] text-[13.5px] leading-[1.65] text-[#292A26]">
                          <BidiInlineText
                            text={row.operationalDefinition[language]}
                            isRtl={isRtl}
                          />
                        </td>
                        <td className="p-4 border-s border-[#E2DCCE] text-[13.5px] leading-[1.65] text-[#5D6058]">
                          <BidiInlineText
                            text={row.measurableIndicators[language]}
                            isRtl={isRtl}
                          />
                        </td>
                        <td className="p-4 border-s border-[#E2DCCE] text-[13.5px] leading-[1.65] text-[#5D6058]">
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
            </section>

            {/* Section 03 — Worked Applied Case Study */}
            <section
              id="applied-section-case-study"
              aria-labelledby="applied-heading-case-study"
              className="scroll-mt-[140px] pt-8 border-t border-[#E2DCCE] space-y-5"
            >
              <div className="space-y-1.5 max-w-[68ch]">
                <span
                  dir="ltr"
                  className="block tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[#94432E]"
                >
                  03
                </span>
                <h2
                  id="applied-heading-case-study"
                  className="tds-font-display tds-type-h2 text-[#292A26]"
                >
                  {isRtl
                    ? 'دراسة الحالة التطبيقية النموذجية'
                    : 'Worked Applied Case Study'}
                </h2>
              </div>

              <div className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] shadow-[var(--shadow-card)] overflow-hidden">
                {/* Case Study Header */}
                <div className="p-5 sm:p-7 border-b border-[#E2DCCE] space-y-3">
                  <h3 className="tds-font-display text-[20px] sm:text-[22px] font-semibold text-[#292A26]">
                    {guide.caseStudy.title[language]}
                  </h3>
                  <p className="text-[13px] leading-[1.65] text-[#5D6058] bg-[#EAE5DA]/65 border border-[#D5CEC0] rounded-[4px] px-3.5 py-2.5 max-w-[68ch]">
                    {guide.caseStudy.contextNote[language]}
                  </p>
                </div>

                {/* 5 Concrete Thesis Blueprint Steps */}
                <div className="divide-y divide-[#E2DCCE]">
                  {guide.caseStudy.steps.map((step) => (
                    <div key={step.stepNumber} className="p-5 sm:p-7 space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span
                            dir="ltr"
                            className="inline-flex items-center justify-center px-2 py-0.5 rounded-[2px] bg-[#F5E7E2] border border-[#D9B7AC] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[#94432E] shrink-0"
                          >
                            {step.stepNumber}
                          </span>
                          <h4 className="tds-font-display text-[17px] sm:text-[18px] font-semibold text-[#292A26]">
                            {step.title[language]}
                          </h4>
                        </div>

                        {step.referenceIds && step.referenceIds.length > 0 && (
                          <div className="flex items-center gap-0.5">
                            {step.referenceIds.map((refId) => (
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
                        className={`text-[15px] ${proseLeadClass} text-[#292A26] max-w-[68ch]`}
                      >
                        <BidiInlineText
                          text={step.content[language]}
                          isRtl={isRtl}
                        />
                      </p>

                      {step.exampleBox && (
                        <div className="bg-[#EAE5DA]/60 border-s-2 border-[#A87528] rounded-e-[4px] px-4 py-3 max-w-[68ch]">
                          <p
                            className={`text-[14px] ${proseLeadClass} text-[#292A26]`}
                          >
                            <BidiInlineText
                              text={step.exampleBox[language]}
                              isRtl={isRtl}
                            />
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Live Lab Bridge Action Strip */}
                <div className="bg-[#EAE5DA] border-t border-[#D5CEC0] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <p className="text-[14.5px] leading-[1.65] font-medium text-[#292A26] max-w-[60ch]">
                    {isRtl ? (
                      <>
                        شاهد كيف تتحقق أرقام دراسة الحالة هذه (
                        <bdi dir="ltr" className="inline-block tds-font-mono">
                          10%
                        </bdi>{' '}
                        قادة رأي ←{' '}
                        <bdi dir="ltr" className="inline-block tds-font-mono">
                          68%
                        </bdi>{' '}
                        وهم أغلبية) مباشرة داخل الشبكة التفاعلية:
                      </>
                    ) : (
                      'See these exact case-study proportions (10% opinion leaders → 68% majority illusion) live inside the network simulation:'
                    )}
                  </p>

                  <button
                    type="button"
                    onClick={handleSimulateCase}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#94432E] hover:bg-[#7F3929] active:bg-[#6E3023] text-[#FFFCF6] text-[14px] font-medium transition-colors cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
                  >
                    <FlaskConical
                      size={17}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>
                      {isRtl
                        ? 'طبّق معطيات الحالة في المختبر التفاعلي'
                        : 'Simulate This Case in the Interactive Lab'}
                    </span>
                    <ForwardArrow
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </section>

            {/* Section 04 — Interactive Self-Check Checklist */}
            <section
              id="applied-section-checklist"
              aria-labelledby="applied-heading-checklist"
              className="scroll-mt-[140px] pt-8 border-t border-[#E2DCCE] space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 max-w-[68ch]">
                <div className="space-y-1.5">
                  <span
                    dir="ltr"
                    className="block tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[#94432E]"
                  >
                    04
                  </span>
                  <h2
                    id="applied-heading-checklist"
                    className="tds-font-display tds-type-h2 text-[#292A26]"
                  >
                    {isRtl
                      ? 'قائمة التحقق الذاتي قبل تسليم الجانب التطبيقي'
                      : 'Self-Check Checklist Before Submitting'}
                  </h2>
                </div>

                <div
                  dir="ltr"
                  aria-live="polite"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-[#EAE5DA] border border-[#D5CEC0] tds-font-mono tds-tabular-nums text-[13px] font-semibold text-[#292A26] self-start sm:self-auto shrink-0"
                >
                  <span className={isChecklistComplete ? 'text-[#5E6C52]' : 'text-[#94432E]'}>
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
                          ? 'bg-[#E2E8DA]/55 border-[#5E6C52]/50'
                          : 'bg-[#FBF9F4] border-[#D5CEC0] hover:bg-[#EAE5DA]/40'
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
                          className={`w-5 h-5 rounded-[3px] border flex items-center justify-center transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-[#496878] peer-focus-visible:outline-offset-2 ${
                            isChecked
                              ? 'bg-[#5E6C52] border-[#5E6C52] text-[#FFFCF6]'
                              : 'bg-[#FFFCF6] border-[#D5CEC0] text-transparent'
                          }`}
                        >
                          <Check size={14} strokeWidth={2.25} />
                        </span>
                      </span>

                      <span className="space-y-1 min-w-0">
                        <span className="block text-[15px] font-semibold leading-[1.55] text-[#292A26]">
                          <BidiInlineText
                            text={item.criterion[language]}
                            isRtl={isRtl}
                          />
                        </span>
                        <span className="block text-[13px] leading-[1.6] text-[#5D6058]">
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
                  className="max-w-[68ch] rounded-[6px] bg-[#E2E8DA] border border-[#5E6C52]/50 p-4 flex items-center gap-3 text-[14.5px] font-medium text-[#292A26]"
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

            {/* Bottom Handoff Card */}
            <section
              aria-labelledby="applied-handoff-heading"
              className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-6 space-y-4 shadow-[var(--shadow-card)] max-w-[68ch]"
            >
              <div className="space-y-1.5">
                <p
                  dir="ltr"
                  className="tds-font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#94432E] uppercase text-start"
                >
                  {isRtl ? 'SOURCES & NEXT STEPS' : 'SOURCES & NEXT STEPS'}
                </p>
                <h2
                  id="applied-handoff-heading"
                  className="tds-font-display text-[21px] font-semibold text-[#292A26]"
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
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] bg-[#94432E] hover:bg-[#7F3929] active:bg-[#6E3023] text-[#FFFCF6] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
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
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] border border-[#5E6C52] text-[#5E6C52] hover:bg-[#E2E8DA] active:bg-[#D4DDCE] bg-transparent text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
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
      </div>
    </main>
  );
}
