import { Fragment, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  MAJORITY_ILLUSION_THEORY,
  type InlineTextSegment,
  type TheorySectionId,
} from '../data/phenomena/majorityIllusion';
import { getReferenceById } from '../data/references';
import { FootnoteCitation } from '../components/phenomenon/FootnoteCitation';

function InlineSegments({
  segments,
}: {
  segments: readonly InlineTextSegment[];
}) {
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.type === 'text') {
          return <Fragment key={index}>{segment.text}</Fragment>;
        }
        if (segment.type === 'strong') {
          return (
            <strong key={index} className="font-semibold text-[#292A26]">
              {segment.text}
            </strong>
          );
        }
        if (segment.type === 'bdi') {
          return (
            <bdi
              key={index}
              dir="ltr"
              className="inline-block text-[#5D6058] font-medium"
            >
              {segment.text}
            </bdi>
          );
        }
        return (
          <FootnoteCitation
            key={`${segment.refId}-${index}`}
            refId={segment.refId}
            phenomenonId="majority-illusion"
          />
        );
      })}
    </>
  );
}

export function TheoryPage() {
  const { language, navigate } = usePlatform();
  const content = MAJORITY_ILLUSION_THEORY[language];
  const ForwardArrow = language === 'ar' ? ArrowLeft : ArrowRight;
  const [activeSection, setActiveSection] = useState<TheorySectionId>('concept');

  const proseLeadClass =
    language === 'ar' ? 'leading-[1.85]' : 'leading-[1.7]';

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const sectionElements = content.sections
      .map((sec) => document.getElementById(`theory-section-${sec.id}`))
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
            'theory-section-',
            '',
          ) as TheorySectionId;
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
  }, [content.sections]);

  const scrollToSection = (sectionId: TheorySectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(`theory-section-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
            {content.masthead.eyebrow}
          </p>

          <h1 className="tds-font-display tds-type-h1 text-[#292A26] flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span>{content.masthead.title}</span>
            {language === 'ar' && content.masthead.titleBdi && (
              <bdi
                dir="ltr"
                className="inline-block tds-font-en-editorial text-[24px] sm:text-[30px] font-normal text-[#5D6058]"
              >
                ({content.masthead.titleBdi})
              </bdi>
            )}
          </h1>

          <p className="tds-type-body-lg text-[#5D6058] max-w-[68ch]">
            {content.masthead.subtitle}
          </p>

          {/* Metadata Strip */}
          <div className="bg-[#EAE5DA] border border-[#D5CEC0] rounded-[4px] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-[#292A26]">
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[#5D6058]"
                />
                <span>{content.masthead.readingTime}</span>
              </span>
              <span aria-hidden="true" className="text-[#686A62]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[#5E6C52]"
                />
                <span>{content.masthead.sourcesCountLabel}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('exp01-discover')}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#94432E] hover:text-[#7F3929] transition-colors cursor-pointer self-start sm:self-auto rounded-[4px] py-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
            >
              <span>{content.masthead.jumpToLabLabel}</span>
              <ForwardArrow size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Mobile Quick-Jump Outline Strip (< lg) */}
        <nav
          aria-label={content.sidebar.outlineTitle}
          className="lg:hidden border-b border-[#D5CEC0] pb-3 max-w-full"
        >
          <div className="flex flex-wrap items-center gap-2">
            {content.sections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-[4px] border text-[12.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                    isActive
                      ? 'bg-[#FBF9F4] border-[#94432E] text-[#94432E] font-semibold'
                      : 'bg-[#EAE5DA]/60 border-[#D5CEC0] text-[#5D6058] hover:text-[#292A26]'
                  }`}
                >
                  <span dir="ltr" className="tds-font-mono tds-tabular-nums me-1.5">
                    {section.number}
                  </span>
                  <span>{section.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Two-Column Editorial Layout */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          {/* Desktop Sticky Outline Sidebar */}
          <aside className="hidden lg:block lg:w-[270px] shrink-0 sticky top-[132px] space-y-5">
            <nav
              aria-label={content.sidebar.outlineTitle}
              className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-4 space-y-3"
            >
              <div className="text-[12px] font-semibold tracking-[0.02em] text-[#686A62]">
                {content.sidebar.outlineTitle}
              </div>
              <ul className="space-y-1">
                {content.sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(section.id)}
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
                          {section.number}
                        </span>
                        <span className="leading-[1.45]">{section.shortLabel}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Compact Academic Study Path Card */}
            <div className="rounded-[8px] bg-[#EAE5DA] border border-[#D5CEC0] p-4 space-y-3">
              <div className="text-[12px] font-semibold text-[#292A26]">
                {content.sidebar.pathTitle}
              </div>
              <ol className="space-y-2">
                {content.sidebar.pathSteps.map((step) => (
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

          {/* Main Editorial Reading Column */}
          <article className="min-w-0 w-full flex-1 max-w-[68ch] space-y-10">
            {content.sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={`theory-section-${section.id}`}
                aria-labelledby={`theory-heading-${section.id}`}
                className={`scroll-mt-[140px] space-y-5 ${
                  sectionIndex > 0 ? 'pt-8 border-t border-[#E2DCCE]' : ''
                }`}
              >
                <div className="space-y-1.5">
                  <span
                    dir="ltr"
                    className="block tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[#94432E]"
                  >
                    {section.number}
                  </span>
                  <h2
                    id={`theory-heading-${section.id}`}
                    className="tds-font-display tds-type-h2 text-[#292A26]"
                  >
                    {section.title}
                  </h2>
                </div>

                {/* Section Paragraphs */}
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className={`text-[16px] sm:text-[17px] ${proseLeadClass} text-[#292A26]`}
                    >
                      <InlineSegments segments={paragraph} />
                    </p>
                  ))}
                </div>

                {/* Optional Pull Quote */}
                {section.pullQuote && (
                  <blockquote className="border-s-[3px] border-[#94432E] bg-[#FBF9F4] px-5 py-4 rounded-e-[4px] border-y border-e border-[#D5CEC0]">
                    <p
                      className={`text-[16px] sm:text-[17px] font-medium ${proseLeadClass} text-[#292A26]`}
                    >
                      <InlineSegments segments={section.pullQuote} />
                    </p>
                  </blockquote>
                )}

                {/* Optional Subsections */}
                {section.subsections && (
                  <div className="space-y-6 pt-2">
                    {section.subsections.map((sub) => (
                      <div key={sub.title} className="space-y-3">
                        <h3 className="tds-font-display tds-type-h3 text-[#292A26]">
                          {sub.title}
                        </h3>
                        <div className="space-y-3.5">
                          {sub.paragraphs.map((paragraph, subIdx) => (
                            <p
                              key={subIdx}
                              className={`text-[16px] sm:text-[17px] ${proseLeadClass} text-[#292A26]`}
                            >
                              <InlineSegments segments={paragraph} />
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Optional Callout Box */}
                {section.callout && (
                  <aside className="rounded-[8px] bg-[#EAE5DA]/80 border border-[#D5CEC0] p-5 space-y-2">
                    <h3 className="text-[15px] font-semibold text-[#94432E]">
                      {section.callout.title}
                    </h3>
                    <p
                      className={`text-[15px] ${proseLeadClass} text-[#292A26]`}
                    >
                      <InlineSegments segments={section.callout.body} />
                    </p>
                  </aside>
                )}

                {/* Section 5 Concept-to-Lab Translation Bridge Table */}
                {section.id === 'bridge' && (
                  <div className="w-full overflow-x-auto rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0]">
                    <table className="w-full min-w-[560px] text-start border-collapse">
                      <thead>
                        <tr className="bg-[#EAE5DA] border-b border-[#D5CEC0]">
                          <th
                            scope="col"
                            className="p-4 text-[13px] font-semibold text-[#292A26] text-start w-1/2"
                          >
                            {content.bridgeTable.colCommunication}
                          </th>
                          <th
                            scope="col"
                            className="p-4 text-[13px] font-semibold text-[#94432E] text-start w-1/2 border-s border-[#D5CEC0]"
                          >
                            {content.bridgeTable.colLab}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DCCE]">
                        {content.bridgeTable.rows.map((row) => (
                          <tr key={row.id} className="align-top">
                            <td className="p-4 space-y-1">
                              <div className="text-[14.5px] font-semibold text-[#292A26]">
                                {row.communicationTerm}{' '}
                                {language === 'ar' && row.communicationSubterm && (
                                  <bdi
                                    dir="ltr"
                                    className="inline-block text-[12.5px] font-normal text-[#5D6058]"
                                  >
                                    ({row.communicationSubterm})
                                  </bdi>
                                )}
                              </div>
                              <p className="text-[13px] leading-[1.6] text-[#5D6058]">
                                {row.communicationExplanation}
                              </p>
                            </td>
                            <td className="p-4 border-s border-[#E2DCCE] space-y-1">
                              <div className="text-[14.5px] font-medium text-[#292A26]">
                                {row.labRepresentation}
                              </div>
                              {row.labTechnicalTerm && (
                                <bdi
                                  dir="ltr"
                                  className="inline-block tds-font-mono text-[12px] font-medium text-[#5E6C52]"
                                >
                                  {row.labTechnicalTerm}
                                </bdi>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Bottom Endnotes Index */}
            <section
              aria-labelledby="theory-endnotes-heading"
              className="pt-8 border-t border-[#D5CEC0] space-y-4"
            >
              <h2
                id="theory-endnotes-heading"
                className="tds-font-display text-[20px] font-semibold text-[#292A26]"
              >
                {content.endnotes.heading}
              </h2>

              <ol className="divide-y divide-[#E2DCCE] rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0]">
                {content.endnotes.referenceIds.map((refId) => {
                  const ref = getReferenceById(refId);
                  if (!ref) return null;
                  return (
                    <li
                      key={ref.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span
                          dir="ltr"
                          className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[#94432E] shrink-0"
                        >
                          [{ref.citationNumber}]
                        </span>
                        <div className="min-w-0">
                          <span
                            dir="ltr"
                            className="text-[13.5px] font-medium text-[#292A26] break-words [overflow-wrap:anywhere]"
                          >
                            {ref.authors} ({ref.year}).{' '}
                            <em className="not-italic font-semibold">
                              {ref.title}
                            </em>
                            .
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          navigate('references', {
                            referencesFilter: {
                              phenomenon: 'majority-illusion',
                              highlightedRefId: ref.id,
                            },
                          })
                        }
                        className="text-[12.5px] font-medium text-[#5E6C52] hover:text-[#94432E] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer rounded-[4px] py-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
                      >
                        {content.endnotes.openInDbLabel}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Next Step Editorial Card */}
            <section
              aria-labelledby="theory-next-step-heading"
              className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-6 space-y-4 shadow-[var(--shadow-card)]"
            >
              <div className="space-y-2">
                <p
                  dir="ltr"
                  className="tds-font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#94432E] uppercase text-start"
                >
                  {content.nextStep.eyebrow}
                </p>
                <h2
                  id="theory-next-step-heading"
                  className="tds-font-display text-[22px] font-semibold text-[#292A26]"
                >
                  {content.nextStep.title}
                </h2>
                <p
                  className={`text-[15px] ${proseLeadClass} text-[#5D6058] max-w-[62ch]`}
                >
                  {content.nextStep.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('exp01-discover')}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] bg-[#94432E] hover:bg-[#7F3929] active:bg-[#6E3023] text-[#FFFCF6] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
                >
                  <span>{content.nextStep.primaryCta}</span>
                  <ForwardArrow size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('exp01-applied')}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] border border-[#5E6C52] text-[#5E6C52] hover:bg-[#E2E8DA] active:bg-[#D4DDCE] bg-transparent text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
                >
                  <span>{content.nextStep.secondaryCta}</span>
                </button>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
