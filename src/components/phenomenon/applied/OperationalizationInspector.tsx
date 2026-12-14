import { useState } from 'react';
import { usePlatform } from '../../../context/PlatformContext';
import type { OperationalizationRow } from '../../../types/phenomenon';
import { BidiText } from '../../common/BidiText';
import { FootnoteCitation } from '../FootnoteCitation';

interface OperationalizationInspectorProps {
  rows: OperationalizationRow[];
}

export function OperationalizationInspector({
  rows,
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
      className="rounded-[8px] bg-[#FBF9F4] border border-[#D5CEC0] p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <span
            dir="ltr"
            className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[#EAE5DA] border border-[#D5CEC0] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[#94432E] shrink-0 mt-0.5"
          >
            02
          </span>
          <h2
            id="applied-station-02-heading"
            className="tds-font-display tds-type-h2 text-[#292A26]"
          >
            {isRtl
              ? 'كيف تحوّل المصطلح النظري إلى مؤشر قابل للقياس؟'
              : 'Turning Communication Concepts into Measurable Indicators'}
          </h2>
        </div>

        <p className="text-[13.5px] font-medium text-[#5E6C52]">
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
              className={`min-h-[42px] px-3.5 py-2 rounded-[4px] border text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                isSelected
                  ? 'bg-[#94432E] border-[#94432E] text-[#FFFCF6]'
                  : 'bg-[#EAE5DA]/70 border-[#D5CEC0] text-[#292A26] hover:bg-[#EAE5DA]'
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
        className="rounded-[8px] bg-[#EAE5DA]/55 border border-[#D5CEC0] p-4 sm:p-5 space-y-4"
      >
        <div className="pb-2 border-b border-[#D5CEC0]/80">
          <h3 className="tds-font-display text-[17px] sm:text-[18px] font-semibold text-[#292A26]">
            <BidiText text={activeRow.concept[language]} isRtl={isRtl} />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {/* Step A: Operational Definition */}
          <div className="rounded-[6px] bg-[#FBF9F4] border border-[#D5CEC0] p-4 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#5D6058] flex items-center gap-1.5">
              <span dir="ltr" className="tds-font-mono text-[#94432E]">
                1
              </span>
              <span>·</span>
              <span>
                {isRtl ? 'المعنى الإجرائي' : 'Operational Definition'}
              </span>
            </div>
            <p
              className={`text-[14px] text-[#292A26] ${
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
          <div className="rounded-[6px] bg-[#FBF9F4] border border-[#D5CEC0] border-t-[3px] border-t-[#94432E] p-4 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#94432E] flex items-center gap-1.5">
              <span dir="ltr" className="tds-font-mono">
                2
              </span>
              <span>·</span>
              <span>{isRtl ? 'ماذا تقيس رقمياً؟' : 'What You Measure'}</span>
            </div>
            <p
              className={`text-[14px] text-[#292A26] font-medium ${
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
          <div className="rounded-[6px] bg-[#FBF9F4] border border-[#D5CEC0] border-t-[3px] border-t-[#5E6C52] p-4 space-y-2">
            <div className="text-[12.5px] font-semibold text-[#5E6C52] flex items-center gap-1.5">
              <span dir="ltr" className="tds-font-mono">
                3
              </span>
              <span>·</span>
              <span>
                {isRtl ? 'أداة الجمع والمرجع' : 'Collection Tool & Source'}
              </span>
            </div>
            <p
              className={`text-[14px] text-[#292A26] ${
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
                <span className="text-[12px] text-[#686A62]">
                  {isRtl ? 'المرجع:' : 'Source:'}
                </span>
                {activeRow.referenceIds.map((refId) => (
                  <FootnoteCitation
                    key={`card-${refId}`}
                    refId={refId}
                    phenomenonId="majority-illusion"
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
