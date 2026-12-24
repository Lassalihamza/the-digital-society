import type { ReactNode } from 'react';
import { BidiText } from './BidiText';

export interface MetricStripItem {
  label: string;
  value: ReactNode;
  detail: string;
  accent?: boolean;
}

interface MetricStripProps {
  items: readonly [MetricStripItem, MetricStripItem];
  isRtl: boolean;
}

export function MetricStrip({ items, isRtl }: MetricStripProps) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      {items.map((item, index) => (
        <div
          key={item.label}
          className={`min-w-0 p-3 sm:p-4 ${
            index === 1
              ? 'border-s border-[var(--color-border)] bg-[var(--color-error-banner-bg)]/35'
              : ''
          }`}
        >
          <div className="text-[13px] font-medium text-[var(--color-text-secondary)]">
            {item.label}
          </div>
          <div
            dir="ltr"
            className={`tds-font-mono tds-tabular-nums mt-1 text-[28px] font-semibold leading-tight sm:text-[34px] ${
              item.accent
                ? 'text-[var(--color-primary)]'
                : 'text-[var(--color-text-primary)]'
            }`}
          >
            {item.value}
          </div>
          <div className="mt-1 text-[12px] text-[var(--color-text-muted)]">
            <BidiText text={item.detail} isRtl={isRtl} />
          </div>
        </div>
      ))}
    </div>
  );
}
