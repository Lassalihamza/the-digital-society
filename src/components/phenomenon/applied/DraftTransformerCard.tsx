import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import type { TheoryVsAppliedContrast } from '../../../types/phenomenon';
import { BidiText } from '../../common/BidiText';

type DraftMode = 'flawed' | 'applied';

interface DraftTransformerCardProps {
  contrasts: TheoryVsAppliedContrast[];
}

export function DraftTransformerCard({ contrasts }: DraftTransformerCardProps) {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const [selectedId, setSelectedId] = useState<string>(
    contrasts[0]?.id ?? 'sample-framing',
  );
  const [mode, setMode] = useState<DraftMode>('flawed');

  const activeCase =
    contrasts.find((item) => item.id === selectedId) ?? contrasts[0];

  if (!activeCase) {
    return null;
  }

  const handleSelectCase = (id: string) => {
    setSelectedId(id);
    setMode('flawed');
  };

  return (
    <section
      aria-labelledby="applied-station-01-heading"
      className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="flex items-start gap-3">
        <span
          dir="ltr"
          className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0 mt-0.5"
        >
          01
        </span>
        <div className="space-y-1">
          <h2
            id="applied-station-01-heading"
            className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
          >
            {isRtl
              ? 'مُصحّح الصياغة التفاعلي — قبل وبعد'
              : 'Interactive Draft Transformer — Before & After'}
          </h2>
          <p className="text-[14px] text-[var(--color-text-secondary)]">
            {isRtl
              ? 'اختر موقفاً بحثياً، ثم حوّل الصياغة النظرية المكررة إلى تحليل تطبيقي مقاس.'
              : 'Pick a thesis moment, inspect the past-tense flaw, and transform it into measurable analysis.'}
          </p>
        </div>
      </div>

      {/* Top Case Selector Pills */}
      <div
        role="tablist"
        aria-label={
          isRtl ? 'نماذج الصياغة البحثية' : 'Research drafting cases'
        }
        className="flex flex-wrap gap-2"
      >
        {contrasts.map((item) => {
          const isSelected = item.id === activeCase.id;
          const label = (item.shortLabel ?? item.stage)[language];
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCase(item.id)}
              className={`min-h-[42px] px-3.5 py-2 rounded-[4px] border text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
                isSelected
                  ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-text-inverted)]'
                  : 'bg-[var(--color-surface-muted)]/70 border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)]'
              }`}
            >
              <BidiText text={label} isRtl={isRtl} />
            </button>
          );
        })}
      </div>

      {/* Mode Switch Segmented Pill */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[var(--color-divider)]">
        <div
          role="tablist"
          aria-label={isRtl ? 'حالة الصياغة' : 'Draft mode'}
          className="inline-flex flex-wrap rounded-[6px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-1 gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'flawed'}
            onClick={() => setMode('flawed')}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[4px] text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
              mode === 'flawed'
                ? 'bg-[var(--color-primary-soft)] text-[var(--color-error)] border border-[var(--color-primary-line)] shadow-xs'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            <X size={14} strokeWidth={2.25} aria-hidden="true" />
            <span>
              {isRtl ? 'صياغة نظرية خاطئة' : 'Flawed Theoretical Draft'}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'applied'}
            onClick={() => setMode('applied')}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[4px] text-[13px] font-semibold transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
              mode === 'applied'
                ? 'bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] border border-[var(--color-secondary)]/40 shadow-xs'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            <Check size={14} strokeWidth={2.25} aria-hidden="true" />
            <span>
              {isRtl ? 'صياغة تطبيقية إجرائية' : 'Sound Applied Draft'}
            </span>
          </button>
        </div>

        <span className="text-[12.5px] font-medium text-[var(--color-text-muted)]">
          <BidiText text={activeCase.stage[language]} isRtl={isRtl} />
        </span>
      </div>

      {/* Focused Stage Plate */}
      {mode === 'flawed' ? (
        <div
          aria-live="polite"
          className="rounded-[6px] bg-[var(--color-primary-soft)]/65 border border-[var(--color-primary-line)] p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--color-primary-soft)] border border-[var(--color-primary-line)] text-[12px] font-semibold text-[var(--color-error)]">
              <X size={13} strokeWidth={2.25} aria-hidden="true" />
              <span>
                {isRtl
                  ? 'تكرار نظري بصيغة الماضي'
                  : 'Past-Tense Theoretical Repetition'}
              </span>
            </span>
          </div>

          <p
            className={`text-[16px] sm:text-[17px] text-[var(--color-text-primary)] max-w-[66ch] ${
              isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
            }`}
          >
            <BidiText
              text={activeCase.flawedTheoreticalDraft[language]}
              isRtl={isRtl}
            />
          </p>

          <div className="pt-3 border-t border-[var(--color-primary-line)]/75 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[13.5px] leading-[1.65] text-[var(--color-error)]">
              <strong className="font-semibold">
                {isRtl ? 'لماذا هي خاطئة؟ ' : 'Why is this flawed? '}
              </strong>
              <BidiText
                text={activeCase.flawedReason[language]}
                isRtl={isRtl}
              />
            </p>

            <button
              type="button"
              onClick={() => setMode('applied')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[4px] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-[var(--color-text-inverted)] text-[14px] font-medium transition-colors cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
            >
              <span>
                {isRtl
                  ? 'حوّلها إلى صياغة تطبيقية'
                  : 'Transform into Applied Analysis'}
              </span>
              <ForwardArrow size={16} strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div
          aria-live="polite"
          className="rounded-[6px] bg-[var(--color-secondary-soft)]/65 border border-[var(--color-secondary)]/40 p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--color-secondary-soft)] border border-[var(--color-secondary)]/40 text-[12px] font-semibold text-[var(--color-secondary)]">
              <Check size={13} strokeWidth={2.25} aria-hidden="true" />
              <span>
                {isRtl
                  ? 'تحليل تطبيقي قابل للقياس'
                  : 'Measurable Applied Analysis'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setMode('flawed')}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-[4px] text-[12.5px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]/70 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
            >
              <RotateCcw size={13} strokeWidth={1.8} aria-hidden="true" />
              <span>{isRtl ? 'قارن بالخطأ' : 'Compare Flawed Draft'}</span>
            </button>
          </div>

          <p
            className={`text-[16px] sm:text-[17px] text-[var(--color-text-primary)] max-w-[66ch] ${
              isRtl ? 'leading-[1.85]' : 'leading-[1.7]'
            }`}
          >
            <BidiText
              text={activeCase.soundAppliedDraft[language]}
              isRtl={isRtl}
            />
          </p>

          {activeCase.proofChips && activeCase.proofChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeCase.proofChips.map((chip, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-[var(--color-surface)] border border-[var(--color-secondary)]/35 text-[12.5px] font-medium text-[var(--color-secondary)]"
                >
                  <Check size={12} strokeWidth={2.2} aria-hidden="true" />
                  <BidiText text={chip[language]} isRtl={isRtl} />
                </span>
              ))}
            </div>
          )}

          <p className="text-[13.5px] leading-[1.65] text-[var(--color-secondary)] font-medium pt-3 border-t border-[var(--color-secondary)]/25">
            <BidiText text={activeCase.appliedReason[language]} isRtl={isRtl} />
          </p>
        </div>
      )}
    </section>
  );
}
