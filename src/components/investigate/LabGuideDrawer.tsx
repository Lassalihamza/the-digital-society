import { useEffect, useRef, useState } from 'react';
import { BookOpen, Play, X } from 'lucide-react';
import type { Language } from '../../types/platform';
import {
  LAB_GUIDE_COPY,
  type LabGuidePresetId,
  type LabGuideTabId,
  type RichSegment,
} from '../../i18n/labGuideCopy';
import { MathFormula } from '../common/MathFormula';

interface LabGuideDrawerProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onApplyGuidePreset: (presetId: LabGuidePresetId) => void;
}

function RichText({ segments }: { segments: readonly RichSegment[] }) {
  return (
    <>
      {segments.map((seg, idx) => {
        const className = [
          seg.ltr ? 'inline-block' : '',
          seg.mono ? 'tds-font-mono tds-tabular-nums text-[12.5px]' : '',
          seg.strong ? 'font-semibold text-[var(--color-text-primary)]' : '',
        ]
          .filter(Boolean)
          .join(' ');

        if (seg.ltr) {
          return (
            <bdi key={idx} dir="ltr" className={className}>
              {seg.text}
            </bdi>
          );
        }

        if (className) {
          return (
            <span key={idx} className={className}>
              {seg.text}
            </span>
          );
        }

        return <span key={idx}>{seg.text}</span>;
      })}
    </>
  );
}

export function LabGuideDrawer({
  isOpen,
  language,
  onClose,
  onApplyGuidePreset,
}: LabGuideDrawerProps) {
  const copy = LAB_GUIDE_COPY[language];
  const [activeTab, setActiveTab] = useState<LabGuideTabId>('metrics');
  const [appliedPresetId, setAppliedPresetId] =
    useState<LabGuidePresetId | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  useEffect(() => {
    if (!appliedPresetId) return;
    const timer = window.setTimeout(() => setAppliedPresetId(null), 2400);
    return () => window.clearTimeout(timer);
  }, [appliedPresetId]);

  const handlePresetClick = (presetId: LabGuidePresetId) => {
    onApplyGuidePreset(presetId);
    setAppliedPresetId(presetId);
  };

  return (
    <>
      {/* Subtle Non-Blocking Scrim */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[var(--color-scrim)]/20 transition-opacity duration-200 motion-reduce:transition-none"
        />
      )}

      {/* Editorial Slide-Over Drawer (End Edge: Left in RTL, Right in LTR) */}
      <aside
        role="dialog"
        aria-modal="false"
        aria-label={copy.drawerAriaLabel}
        aria-hidden={!isOpen}
        className={`fixed top-0 end-0 h-dvh w-full max-w-[100vw] sm:w-[460px] lg:w-[500px] overflow-x-hidden bg-[var(--color-surface)] border-s border-[var(--color-border)] shadow-[var(--shadow-modal)] z-50 flex flex-col transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen
            ? 'translate-x-0 pointer-events-auto visible'
            : 'ltr:translate-x-full rtl:-translate-x-full pointer-events-none invisible'
        }`}
      >
        {/* Drawer Header */}
        <header className="bg-[var(--color-bg-paper)] border-b border-[var(--color-border)] p-4 sm:p-5 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div
                dir="ltr"
                className="tds-font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--color-primary)] text-start"
              >
                {copy.eyebrow}
              </div>
              <h3 className="tds-font-display text-[20px] sm:text-[23px] font-semibold leading-[1.3] text-[var(--color-text-primary)] mt-1">
                {copy.title}
              </h3>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={copy.closeAriaLabel}
              className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-[4px] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] transition-colors cursor-pointer shrink-0"
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <p className="text-[13px] leading-[1.55] text-[var(--color-text-secondary)] mt-2">
            {copy.subtitle}
          </p>

          {/* 4 Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={copy.tabsAriaLabel}
            className="grid grid-cols-2 sm:grid-cols-4 gap-1 bg-[var(--color-surface-muted)] p-1 rounded-[4px] mt-4"
          >
            {copy.tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[38px] px-2 py-1.5 rounded-[3px] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                    isSelected
                      ? 'bg-[var(--color-surface)] text-[var(--color-primary)] font-semibold border border-[var(--color-border)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Scrollable Editorial Body */}
        <div
          ref={bodyScrollRef}
          className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden p-4 sm:p-5 space-y-4 text-[var(--color-text-primary)]"
        >
          {/* TAB 1: METRICS */}
          {activeTab === 'metrics' && (
            <>
              {copy.tab1Metrics.blocks.map((block) => (
                <section
                  key={block.id}
                  className="bg-[var(--color-bg-paper)]/60 border border-[var(--color-divider)] rounded-[6px] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[var(--color-divider)]">
                    <h4 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                      {block.titleArOrEn}
                    </h4>
                    <span
                      dir="ltr"
                      className="tds-font-mono text-[11px] font-medium text-[var(--color-primary)]"
                    >
                      {block.titleBadgeLtr}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11.5px] font-semibold text-[var(--color-secondary)]">
                      {copy.sectionLabels.whatItMeasures}
                    </div>
                    <p className="text-[13px] leading-[1.6] text-[var(--color-text-primary)]">
                      <RichText segments={block.whatItMeasures} />
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11.5px] font-semibold text-[var(--color-secondary)]">
                      {copy.sectionLabels.formulaAndSymbols}
                    </div>
                    <div className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-divider)] px-3 py-2 overflow-x-auto flex justify-center">
                      <MathFormula id={block.formulaId} size="sm" />
                    </div>
                    <p className="text-[12px] leading-[1.55] text-[var(--color-text-secondary)]">
                      <RichText segments={block.symbolNotes} />
                    </p>
                  </div>

                  <div className="rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)]/80 p-3 space-y-1">
                    <div className="text-[11.5px] font-semibold text-[var(--color-primary)]">
                      {copy.sectionLabels.workedExample}
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[var(--color-text-primary)]">
                      <RichText segments={block.workedExample} />
                    </p>
                  </div>
                </section>
              ))}

              <div className="pt-1 space-y-2">
                <button
                  type="button"
                  onClick={() => handlePresetClick(copy.tab1Metrics.presetId)}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-[4px] border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <Play size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{copy.tab1Metrics.presetBtnLabel}</span>
                </button>
                {appliedPresetId === copy.tab1Metrics.presetId && (
                  <p className="text-[12px] text-[var(--color-success)] font-medium text-center">
                    {copy.presetSuccessNotice}
                  </p>
                )}
              </div>
            </>
          )}

          {/* TAB 2: DRIVERS & REWIRING */}
          {activeTab === 'drivers' && (
            <>
              {copy.tab2Drivers.blocks.map((block) => (
                <section
                  key={block.id}
                  className="bg-[var(--color-bg-paper)]/60 border border-[var(--color-divider)] rounded-[6px] p-4 space-y-3"
                >
                  <div className="pb-2 border-b border-[var(--color-divider)] space-y-0.5">
                    <h4 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                      {block.title}
                    </h4>
                    {block.titleBadgeLtr && (
                      <div
                        dir="ltr"
                        className="tds-font-mono text-[11px] text-[var(--color-primary)] text-start"
                      >
                        {block.titleBadgeLtr}
                      </div>
                    )}
                  </div>

                  {block.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[13px] leading-[1.6] text-[var(--color-text-primary)]"
                    >
                      <RichText segments={para} />
                    </p>
                  ))}

                  {block.formulas && (
                    <div className="space-y-1.5">
                      {block.formulas.map((f) => (
                        <div
                          key={f.formulaId}
                          className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-divider)] px-3 py-2 flex flex-col items-center gap-1 overflow-x-auto"
                        >
                          <span
                            dir="ltr"
                            className="tds-font-mono text-[10.5px] text-[var(--color-text-muted)]"
                          >
                            {f.label}
                          </span>
                          <MathFormula id={f.formulaId} size="sm" />
                        </div>
                      ))}
                    </div>
                  )}

                  {block.bullets && (
                    <ul className="space-y-2">
                      {block.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-divider)] p-2.5 text-[12.5px] leading-[1.55] space-y-0.5"
                        >
                          <div className="flex flex-wrap items-center gap-1.5 font-semibold text-[var(--color-text-primary)]">
                            <span>{b.label}</span>
                            {b.labelLtr && (
                              <bdi
                                dir="ltr"
                                className="inline-block tds-font-mono text-[11px] text-[var(--color-primary)]"
                              >
                                ({b.labelLtr})
                              </bdi>
                            )}
                          </div>
                          <p className="text-[var(--color-text-secondary)]">
                            <RichText segments={b.detail} />
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="pt-1 space-y-2">
                <button
                  type="button"
                  onClick={() => handlePresetClick(copy.tab2Drivers.presetId)}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-[4px] border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <Play size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{copy.tab2Drivers.presetBtnLabel}</span>
                </button>
                {appliedPresetId === copy.tab2Drivers.presetId && (
                  <p className="text-[12px] text-[var(--color-success)] font-medium text-center">
                    {copy.presetSuccessNotice}
                  </p>
                )}
              </div>
            </>
          )}

          {/* TAB 3: CHARTS & HISTOGRAM */}
          {activeTab === 'charts' && (
            <>
              {copy.tab3Charts.blocks.map((block) => (
                <section
                  key={block.id}
                  className="bg-[var(--color-bg-paper)]/60 border border-[var(--color-divider)] rounded-[6px] p-4 space-y-3"
                >
                  <div className="pb-2 border-b border-[var(--color-divider)] space-y-0.5">
                    <h4 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                      {block.title}
                    </h4>
                    {block.titleBadgeLtr && (
                      <div
                        dir="ltr"
                        className="tds-font-mono text-[11px] text-[var(--color-primary)] text-start"
                      >
                        {block.titleBadgeLtr}
                      </div>
                    )}
                  </div>

                  {block.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[13px] leading-[1.6] text-[var(--color-text-primary)]"
                    >
                      <RichText segments={para} />
                    </p>
                  ))}

                  <ul className="space-y-2">
                    {block.highlights.map((item, hIdx) => (
                      <li
                        key={hIdx}
                        className="rounded-[4px] bg-[var(--color-surface)] border border-[var(--color-divider)] p-2.5 flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-[var(--color-text-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${item.dotColorClass}`}
                        />
                        <span>
                          <RichText segments={item.text} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <div className="pt-1 space-y-2">
                <button
                  type="button"
                  onClick={() => handlePresetClick(copy.tab3Charts.presetId)}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-[4px] border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <Play size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{copy.tab3Charts.presetBtnLabel}</span>
                </button>
                {appliedPresetId === copy.tab3Charts.presetId && (
                  <p className="text-[12px] text-[var(--color-success)] font-medium text-center">
                    {copy.presetSuccessNotice}
                  </p>
                )}
              </div>
            </>
          )}

          {/* TAB 4: LECTURE & LAB WORKFLOW TOOLS */}
          {activeTab === 'lecture' && (
            <>
              {copy.tab4Lecture.blocks.map((block) => (
                <section
                  key={block.id}
                  className="bg-[var(--color-bg-paper)]/60 border border-[var(--color-divider)] rounded-[6px] p-4 space-y-2.5"
                >
                  <div className="pb-2 border-b border-[var(--color-divider)] space-y-0.5">
                    <h4 className="text-[14px] font-semibold text-[var(--color-text-primary)]">
                      {block.title}
                    </h4>
                    {block.titleBadgeLtr && (
                      <div
                        dir="ltr"
                        className="tds-font-mono text-[11px] text-[var(--color-primary)] text-start"
                      >
                        {block.titleBadgeLtr}
                      </div>
                    )}
                  </div>

                  <p className="text-[13px] leading-[1.65] text-[var(--color-text-primary)]">
                    <RichText segments={block.body} />
                  </p>
                </section>
              ))}
            </>
          )}
        </div>

        {/* Minimal Footer Anchor */}
        <footer className="bg-[var(--color-bg-paper)] border-t border-[var(--color-border)] px-5 py-3 flex items-center justify-between gap-2 text-[11.5px] text-[var(--color-text-muted)] shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={13} strokeWidth={1.75} aria-hidden="true" />
            <bdi dir="ltr" className="inline-block tds-font-mono">
              Lerman, Yan &amp; Wu (2016)
            </bdi>
          </span>
          <span dir="ltr" className="tds-font-mono">
            N = 100 · Esc
          </span>
        </footer>
      </aside>
    </>
  );
}
