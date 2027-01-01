import { useState } from 'react';
import { usePlatform } from '../../../context/PlatformContext';
import type { OperationalizationRow, PhenomenonId } from '../../../types/phenomenon';
import { BidiText } from '../../common/BidiText';
import { FootnoteCitation } from '../FootnoteCitation';

interface OperationalizationInspectorProps {
  rows: OperationalizationRow[];
  phenomenonId: PhenomenonId;
}

export function OperationalizationInspector({
  rows,
  phenomenonId,
}: OperationalizationInspectorProps) {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const [selectedId, setSelectedId] = useState<string>(
    rows[0]?.id ?? 'op-hubs',
  );

  const activeRow = rows.find((row) => row.id === selectedId) ?? rows[0];

  if (!activeRow) {
    return null;
  }

  return (
    <section
      aria-labelledby="applied-station-02-heading"
      className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <span
            dir="ltr"
            className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0 mt-0.5"
          >
            02
          </span>
          <h2
            id="applied-station-02-heading"
            className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
          >
            {isRtl
              ? 'كيف تحوّل المصطلح النظري إلى مؤشر قابل للقياس؟'
              : 'Turning Communication Concepts into Measurable Indicators'}
          </h2>
        </div>

        <p className="text-[13.5px] font-medium text-[var(--color-secondary)]">
          {isRtl
            ? 'اختر المصطلح الذي تريد قياسه في دراستك:'
            : 'Select a concept to inspect how to measure it empirically:'}
        </p>
      </div>

      {/* 5 Tappable Concept Pills */}
      <div
        role="tablist"
        aria-label={
          isRtl
            ? 'مصطلحات التحويل الإجرائي'
            : 'Operationalization concepts'
        }
        className="flex flex-wrap gap-2"
      >
        {rows.map((row) => {
          const isSelected = row.id === activeRow.id;
          const label = (row.shortLabel ?? row.concept)[language];
          return (
            <button
              key={row.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(row.id)}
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

      {/* Single Visual 3-Step Flow Display */}
      <div
        aria-live="polite"
        className="rounded-[8px] bg-[var(--color-surface-muted)]/55 border border-[var(--color-border)] p-4 sm:p-5 space-y-4"
      >
        <div className="pb-2 border-b border-[var(--color-border)]/80">
          <h3 className="tds-font-display text-[17px] sm:text-[18px] font-semibold text-[var(--color-text-primary)]">
            <BidiText text={activeRow.concept[language]} isRtl={isRtl} />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {/* Step A: Operational Definition */}
          <div className="rounded-[6px] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 space-y-2">
            <div className="text-[12.5px] font-semibold text-[var(--color-text-secondary)] flex items-center gap-1.5">
              <span dir="ltr" className="tds-font-mono text-[var(--color-primary)]">
                1
              </span>
              <span>·</span>
              <span>
                {isRtl ? 'المعنى الإجرائي' : 'Operational Definition'}
              </span>
            </div>
            <p
              className={`text-[14px] text-[var(--color-text-primary)] ${
                isRtl ? 'leading-[1.75]' : 'leading-[1.65]'
              }`}
            >
              <BidiText
                text={activeRow.operationalDefinition[language]}
                isRtl={isRtl}
              />
            </p>
          </div>

          {/* Step B: What You Measure */}
          <div className="rounded-[6px] bg-[var(--color-surface)] border border-[var(--color-border)] border-t-[3px] border-t-[var(--color-primary)] p-4 space-y-2">
            <div className="text-[12.5px] font-semibold text-[var(--color-primary)] flex items-center gap-1.5">
              <span dir="ltr" className="tds-font-mono">
                2
              </span>
              <span>·</span>
              <span>{isRtl ? 'ماذا تقيس رقمياً؟' : 'What You Measure'}</span>
            </div>
            <p
              className={`text-[14px] text-[var(--color-text-primary)] font-medium ${
                isRtl ? 'leading-[1.75]' : 'leading-[1.65]'
              }`}
            >
              <BidiText
                text={activeRow.measurableIndicators[language]}
                isRtl={isRtl}
              />
            </p>
          </div>

          {/* Step C: Collection Tool & Source */}
          <div className="rounded-[6px] bg-[var(--color-surface)] border border-[var(--color-border)] border-t-[3px] border-t-[var(--color-secondary)] p-4 space-y-2">
            <div className="text-[12.5px] font-semibold text-[var(--color-secondary)] flex items-center gap-1.5">
              <span dir="ltr" className="tds-font-mono">
                3
              </span>
              <span>·</span>
              <span>
                {isRtl ? 'أداة الجمع والمرجع' : 'Collection Tool & Source'}
              </span>
            </div>
            <p
              className={`text-[14px] text-[var(--color-text-primary)] ${
                isRtl ? 'leading-[1.75]' : 'leading-[1.65]'
              }`}
            >
              <BidiText
                text={activeRow.collectionMethod[language]}
                isRtl={isRtl}
              />
            </p>
            {activeRow.referenceIds && activeRow.referenceIds.length > 0 && (
              <div className="pt-1 flex flex-wrap items-center gap-1.5">
                <span className="text-[12px] text-[var(--color-text-muted)]">
                  {isRtl ? 'المرجع:' : 'Source:'}
                </span>
                {activeRow.referenceIds.map((refId) => (
                  <FootnoteCitation
                    key={`card-${refId}`}
                    refId={refId}
                    phenomenonId={phenomenonId}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
