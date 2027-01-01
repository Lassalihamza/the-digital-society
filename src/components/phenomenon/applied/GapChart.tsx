import { usePlatform } from '../../../context/PlatformContext';
import type { PhenomenonAppliedGuide } from '../../../types/phenomenon';

/** Two bars on one 0-100 scale, with the gap stated in percentage points. */
export function GapChart({
  chart,
}: {
  chart: PhenomenonAppliedGuide['caseStudy']['chart'];
}) {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const gap = chart.visible.pct - chart.baseline.pct;
  const bars = [
    { ...chart.visible, color: 'var(--color-primary)' },
    { ...chart.baseline, color: 'var(--color-info)' },
  ];

  return (
    <figure className="rounded-[6px] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 space-y-3 max-w-[540px]">
      {bars.map((bar) => (
        <div key={bar.label.en}>
          <div className="text-[13px] font-medium text-[var(--color-text-primary)]">
            {bar.label[language]}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <div className="h-5 flex-1 rounded-[2px] bg-[var(--color-surface-muted)]">
              <div
                className="h-full rounded-e-[4px]"
                style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
              />
            </div>
            <span
              dir="ltr"
              className="w-11 shrink-0 text-end tds-font-mono tds-tabular-nums text-[14px] font-semibold text-[var(--color-text-primary)]"
            >
              {bar.pct}%
            </span>
          </div>
        </div>
      ))}
      <figcaption className="border-t border-[var(--color-divider)] pt-2 text-[13px] text-[var(--color-text-secondary)]">
        <strong className="font-semibold text-[var(--color-text-primary)]">
          {chart.gapLabel[language]}:{' '}
          {isRtl ? `${gap} نقطة مئوية` : `${gap} percentage points`}
        </strong>
        {' · '}
        {isRtl ? 'أرقام افتراضية للتعليم' : 'Invented figures, for teaching'}
      </figcaption>
    </figure>
  );
}
