import { Fragment, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type {
  InlineTextSegment,
  TheorySectionId,
} from '../data/phenomena/majorityIllusion';
import { THEORY_CONTENT } from '../data/phenomena';
import { EXPERIMENTS, getPillarRoute } from '../data/experiments';
import type { PhenomenonId } from '../types/phenomenon';
import { getReferenceById } from '../data/references';
import { FootnoteCitation } from '../components/phenomenon/FootnoteCitation';
import { GlossaryTerm } from '../components/phenomenon/GlossaryTerm';
import { ReadingDock } from '../components/phenomenon/ReadingDock';
import { CHAPTER_FIGURES } from '../components/phenomenon/figures';
import { StudyScene } from '../components/common/StudyScene';
import { useActiveSection } from '../components/phenomenon/useActiveSection';
import { useSpotlight } from '../components/phenomenon/useSpotlight';
import { GLOSSARY } from '../data/glossary';
import { scrollBehavior } from '../utils/motion';

function InlineSegments({
  segments,
  phenomenonId,
}: {
  segments: readonly InlineTextSegment[];
  phenomenonId: PhenomenonId;
}) {
  const { language } = usePlatform();
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.type === 'text') {
          return <Fragment key={index}>{segment.text}</Fragment>;
        }
        if (segment.type === 'strong') {
          const meaning = GLOSSARY[language][segment.text];
          if (meaning) {
            return <GlossaryTerm key={index} term={segment.text} meaning={meaning} />;
          }
          return (
            <strong key={index} className="font-semibold text-[var(--color-text-primary)]">
              {segment.text}
            </strong>
          );
        }
        if (segment.type === 'bdi') {
          return (
            <bdi
              key={index}
              dir="ltr"
              className="inline-block text-[var(--color-text-secondary)] font-medium"
            >
              {segment.text}
            </bdi>
          );
        }
        return (
          <FootnoteCitation
            key={`${segment.refId}-${index}`}
            refId={segment.refId}
            phenomenonId={phenomenonId}
          />
        );
      })}
    </>
  );
}

export function TheoryPage({ phenomenonId }: { phenomenonId: PhenomenonId }) {
  const { language, navigate } = usePlatform();
  const content = THEORY_CONTENT[phenomenonId][language];
  const labRoute = getPillarRoute(EXPERIMENTS[phenomenonId], 'lab');
  const appliedRoute = getPillarRoute(EXPERIMENTS[phenomenonId], 'applied');
  const ForwardArrow = language === 'ar' ? ArrowLeft : ArrowRight;
  const activeSection = useActiveSection(
    content.sections.map((section) => section.id),
    'theory-section-',
  );

  const figures = CHAPTER_FIGURES[phenomenonId];
  const [scenePlayed, setScenePlayed] = useState(false);
  useSpotlight(content);

  // The opening picture plays its change once the chapter is on screen.
  useEffect(() => {
    const timer = window.setTimeout(() => setScenePlayed(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToSection = (sectionId: TheorySectionId) => {
    const target = document.getElementById(`theory-section-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    }
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full max-w-full overflow-x-clip focus:outline-none"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10">
        {/* Editorial Masthead Header */}
        <header className="grid items-center gap-x-10 gap-y-5 border-b border-[var(--color-border)] pb-6 lg:grid-cols-[1fr_360px]">
          <div className="min-w-0 space-y-4">
          <p className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] uppercase text-start">
            {content.masthead.eyebrow}
          </p>

          <h1 className="tds-font-display tds-type-h1 text-[var(--color-text-primary)] flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span>{content.masthead.title}</span>
            {language === 'ar' && content.masthead.titleBdi && (
              <bdi
                dir="ltr"
                className="inline-block tds-font-en-editorial text-[24px] sm:text-[30px] font-normal text-[var(--color-text-secondary)]"
              >
                ({content.masthead.titleBdi})
              </bdi>
            )}
          </h1>

          <p className="tds-type-body-lg text-[var(--color-text-secondary)] max-w-[68ch]">
            {content.masthead.subtitle}
          </p>
          </div>

          <button
            type="button"
            onClick={() => setScenePlayed((value) => !value)}
            aria-label={
              language === 'ar' ? 'أعد تشغيل المشهد' : 'Play the scene again'
            }
            className="w-full max-w-[420px] cursor-pointer justify-self-center rounded-[8px] bg-[var(--color-surface-muted)] p-4"
          >
            <StudyScene id={phenomenonId} active={scenePlayed} />
          </button>

          {/* Metadata Strip */}
          <div className="bg-[var(--color-surface-muted)] border border-[var(--color-border)] rounded-[4px] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 lg:col-span-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-[var(--color-text-primary)]">
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[var(--color-text-secondary)]"
                />
                <span>{content.masthead.readingTime}</span>
              </span>
              <span aria-hidden="true" className="text-[var(--color-text-muted)]">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[var(--color-secondary)]"
                />
                <span>{content.masthead.sourcesCountLabel}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate(labRoute)}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors cursor-pointer self-start sm:self-auto rounded-[4px] py-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
            >
              <span>{content.masthead.jumpToLabLabel}</span>
              <ForwardArrow size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </header>

        <ReadingDock
          items={content.sections.map(({ id, number, shortLabel }) => ({
            id,
            number,
            label: shortLabel,
          }))}
          activeId={activeSection}
          label={content.sidebar.outlineTitle}
          onJump={scrollToSection}
        />

        {/* Two-Column Editorial Layout */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          {/* Desktop Sticky Outline Sidebar */}
          <aside className="hidden lg:block lg:w-[270px] shrink-0 sticky top-[80px] space-y-5">
            <nav
              aria-label={content.sidebar.outlineTitle}
              className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 space-y-3"
            >
              <div className="text-[12px] font-semibold tracking-[0.02em] text-[var(--color-text-muted)]">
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
                        className={`w-full min-h-11 text-start px-2.5 py-2 rounded-[4px] text-[13px] flex items-baseline gap-2.5 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${
                          isActive
                            ? 'bg-[var(--color-primary-soft)]/70 text-[var(--color-primary)] font-semibold'
                            : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]/60 hover:text-[var(--color-text-primary)]'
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
            <div className="rounded-[8px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4 space-y-3">
              <div className="text-[12px] font-semibold text-[var(--color-text-primary)]">
                {content.sidebar.pathTitle}
              </div>
              <ol className="space-y-2">
                {content.sidebar.pathSteps.map((step) => (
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

          {/* Main Editorial Reading Column */}
          <article className="min-w-0 w-full flex-1 max-w-[68ch] space-y-10">
            {content.sections.map((section, sectionIndex) => {
              const SectionFigure = figures[section.id];
              return (
              <section
                key={section.id}
                id={`theory-section-${section.id}`}
                aria-labelledby={`theory-heading-${section.id}`}
                className={`scroll-mt-[140px] space-y-5 ${
                  sectionIndex > 0 ? 'pt-8 border-t border-[var(--color-divider)]' : ''
                }`}
              >
                <div className="space-y-1.5">
                  <span
                    dir="ltr"
                    className="block tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)]"
                  >
                    {section.number}
                  </span>
                  <h2
                    id={`theory-heading-${section.id}`}
                    className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
                  >
                    {section.title}
                  </h2>
                </div>

                {/* Section Paragraphs */}
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="tds-prose tds-spot text-[var(--color-text-primary)]"
                    >
                      <InlineSegments segments={paragraph} phenomenonId={phenomenonId} />
                    </p>
                  ))}
                </div>

                {/* Optional Pull Quote */}
                {section.pullQuote && (
                  <blockquote className="border-s-[3px] border-[var(--color-primary)] bg-[var(--color-surface)] px-5 py-4 rounded-e-[4px] border-y border-e border-[var(--color-border)]">
                    <p
                      className="tds-prose font-medium text-[var(--color-text-primary)]"
                    >
                      <InlineSegments segments={section.pullQuote} phenomenonId={phenomenonId} />
                    </p>
                  </blockquote>
                )}

                {/* Optional Subsections */}
                {section.subsections && (
                  <div className="space-y-6 pt-2">
                    {section.subsections.map((sub, subIndex) => {
                      const SubFigure = figures[`${section.id}/${subIndex}`];
                      return (
                      <div key={sub.title} className="space-y-3">
                        <h3 className="tds-font-display tds-type-h3 text-[var(--color-text-primary)]">
                          {sub.title}
                        </h3>
                        <div className="space-y-3.5">
                          {sub.paragraphs.map((paragraph, subIdx) => (
                            <p
                              key={subIdx}
                              className="tds-prose tds-spot text-[var(--color-text-primary)]"
                            >
                              <InlineSegments segments={paragraph} phenomenonId={phenomenonId} />
                            </p>
                          ))}
                        </div>
                        {SubFigure && <SubFigure />}
                      </div>
                      );
                    })}
                  </div>
                )}

                {SectionFigure && <SectionFigure />}

                {/* Optional Callout Box */}
                {section.callout && (
                  <aside className="rounded-[8px] bg-[var(--color-surface-muted)]/80 border border-[var(--color-border)] p-5 space-y-2">
                    <h3 className="text-[15px] font-semibold text-[var(--color-primary)]">
                      {section.callout.title}
                    </h3>
                    <p
                      className="tds-prose text-[var(--color-text-primary)]"
                    >
                      <InlineSegments segments={section.callout.body} phenomenonId={phenomenonId} />
                    </p>
                  </aside>
                )}

                {/* Section 5 Concept-to-Lab Translation Bridge Table */}
                {section.id === 'bridge' && (
                  <div className="w-full overflow-x-auto rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <table className="w-full text-start border-collapse max-sm:block [&_tbody]:max-sm:block [&_tr]:max-sm:block [&_td]:max-sm:block">
                      <thead className="max-sm:sr-only">
                        <tr className="bg-[var(--color-surface-muted)] border-b border-[var(--color-border)]">
                          <th
                            scope="col"
                            className="p-4 text-[13px] font-semibold text-[var(--color-text-primary)] text-start w-1/2"
                          >
                            {content.bridgeTable.colCommunication}
                          </th>
                          <th
                            scope="col"
                            className="p-4 text-[13px] font-semibold text-[var(--color-primary)] text-start w-1/2 border-s border-[var(--color-border)]"
                          >
                            {content.bridgeTable.colLab}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--color-divider)]">
                        {content.bridgeTable.rows.map((row) => (
                          <tr key={row.id} className="align-top">
                            <td className="p-4 space-y-1">
                              <div className="text-[14.5px] font-semibold text-[var(--color-text-primary)]">
                                {row.communicationTerm}{' '}
                                {language === 'ar' && row.communicationSubterm && (
                                  <bdi
                                    dir="ltr"
                                    className="inline-block text-[12.5px] font-normal text-[var(--color-text-secondary)]"
                                  >
                                    ({row.communicationSubterm})
                                  </bdi>
                                )}
                              </div>
                              <p className="text-[13px] leading-[1.6] text-[var(--color-text-secondary)]">
                                {row.communicationExplanation}
                              </p>
                            </td>
                            <td className="p-4 space-y-1 max-sm:pt-0 sm:border-s sm:border-[var(--color-divider)]">
                              <div className="text-[14.5px] font-medium text-[var(--color-text-primary)]">
                                {row.labRepresentation}
                              </div>
                              {row.labTechnicalTerm && (
                                <bdi
                                  dir="ltr"
                                  className="inline-block tds-font-mono text-[12px] font-medium text-[var(--color-secondary)]"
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
              );
            })}

            {/* Bottom Endnotes Index */}
            <section
              aria-labelledby="theory-endnotes-heading"
              className="pt-8 border-t border-[var(--color-border)] space-y-4"
            >
              <h2
                id="theory-endnotes-heading"
                className="tds-font-display text-[20px] font-semibold text-[var(--color-text-primary)]"
              >
                {content.endnotes.heading}
              </h2>

              <ol className="divide-y divide-[var(--color-divider)] rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)]">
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
                          className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0"
                        >
                          [{ref.citationNumber}]
                        </span>
                        <div className="min-w-0">
                          <span
                            dir="ltr"
                            className="text-[13.5px] font-medium text-[var(--color-text-primary)] break-words [overflow-wrap:anywhere]"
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
                              phenomenon: phenomenonId,
                              highlightedRefId: ref.id,
                            },
                          })
                        }
                        className="text-[12.5px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer rounded-[4px] py-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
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
              className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-6 space-y-4 shadow-[var(--shadow-card)]"
            >
              <div className="space-y-2">
                <p className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] uppercase text-start">
                  {content.nextStep.eyebrow}
                </p>
                <h2
                  id="theory-next-step-heading"
                  className="tds-font-display text-[22px] font-semibold text-[var(--color-text-primary)]"
                >
                  {content.nextStep.title}
                </h2>
                <p
                  className="tds-prose text-[var(--color-text-secondary)] max-w-[62ch]"
                >
                  {content.nextStep.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate(labRoute)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-[var(--color-text-inverted)] text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
                >
                  <span>{content.nextStep.primaryCta}</span>
                  <ForwardArrow size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate(appliedRoute)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[4px] border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] active:bg-[var(--color-secondary-active)] bg-transparent text-[15px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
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
