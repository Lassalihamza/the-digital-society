import { ArrowLeft, ArrowLeftRight, ArrowRight, Lock } from 'lucide-react';
import type { HomepageCopy } from '../../i18n/homepageCopy';
import type { Language } from '../../types/platform';

interface ActiveExperimentCardProps {
  language: Language;
  copy: HomepageCopy['gallery']['exp01'];
  onStart: () => void;
}

export function ActiveExperimentCard({
  language,
  copy,
  onStart,
}: ActiveExperimentCardProps) {
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <article className="tds-card-active w-full flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="tds-font-mono text-[12px] font-medium tracking-[0.04em] text-[var(--color-text-secondary)]">
            {copy.eyebrow}
          </span>
          <span
            dir="ltr"
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[var(--radius-badge)] bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] border border-[var(--color-secondary)]/30 tds-font-mono text-[11px] font-semibold tracking-[0.06em]"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] tds-live-dot inline-block shrink-0"
            />
            <span>{copy.statusBadge}</span>
          </span>
        </div>

        <h3 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)] mt-3">
          {copy.title}
        </h3>
        <p className="text-[15px] sm:text-[16px] font-medium text-[var(--color-primary)] mt-1">
          {copy.subtitle}
        </p>

        <p className="tds-type-body text-[var(--color-text-secondary)] mt-3 max-w-[60ch]">
          {copy.description}
        </p>

        <div className="flex flex-wrap items-center gap-2 mt-4">
          {copy.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-1 rounded-[var(--radius-badge)] bg-[var(--color-bg-paper)] border border-[var(--color-border)] text-[12px] font-medium text-[var(--color-text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Visual & Numeric Preview Box (Visible on Desktop & Mobile, Non-Interactive Static Comparison) */}
        <div className="mt-5 rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-5 sm:gap-7">
              <div>
                <div
                  dir="ltr"
                  className="tds-font-mono tds-tabular-nums text-[28px] sm:text-[34px] font-semibold leading-[1.05] text-[var(--color-primary)]"
                >
                  {copy.previewTrueRatioValue}
                </div>
                <div className="tds-type-caption text-[var(--color-text-secondary)] mt-1">
                  {copy.previewTrueRatioLabel}
                </div>
              </div>

              <ArrowLeftRight
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-[var(--color-text-muted)] shrink-0"
              />

              <div>
                <div
                  dir="ltr"
                  className="tds-font-mono tds-tabular-nums text-[28px] sm:text-[34px] font-semibold leading-[1.05] text-[var(--color-text-primary)]"
                >
                  {copy.previewLocalMajorityValue}
                </div>
                <div className="tds-type-caption text-[var(--color-text-secondary)] mt-1">
                  {copy.previewLocalMajorityLabel}
                </div>
              </div>
            </div>

            {/* Mini Editorial Motif representing 10% hub visibility */}
            <svg
              viewBox="0 0 112 52"
              className="w-[112px] h-[52px] shrink-0 hidden sm:block"
              aria-hidden="true"
            >
              <g stroke="var(--viz-default-edge)" strokeWidth="1.25">
                <line x1="20" y1="26" x2="54" y2="14" />
                <line x1="20" y1="26" x2="54" y2="38" />
                <line x1="54" y1="14" x2="92" y2="26" />
                <line x1="54" y1="38" x2="92" y2="26" />
                <line x1="54" y1="14" x2="54" y2="38" />
              </g>
              <circle
                cx="54"
                cy="14"
                r="11"
                fill="none"
                stroke="var(--viz-local-majority-ring)"
                strokeWidth="1.5"
              />
              <circle
                cx="54"
                cy="14"
                r="6"
                fill="var(--viz-active-node)"
                stroke="var(--color-surface-muted)"
                strokeWidth="1.5"
              />
              <circle
                cx="20"
                cy="26"
                r="5"
                fill="var(--viz-inactive-node)"
                stroke="var(--color-surface-muted)"
                strokeWidth="1.5"
              />
              <circle
                cx="54"
                cy="38"
                r="5"
                fill="var(--viz-inactive-node)"
                stroke="var(--color-surface-muted)"
                strokeWidth="1.5"
              />
              <circle
                cx="92"
                cy="26"
                r="5"
                fill="var(--viz-inactive-node)"
                stroke="var(--color-surface-muted)"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-1">
        <button type="button" onClick={onStart} className="tds-btn-primary w-full sm:w-auto">
          <span>{copy.ctaLabel}</span>
          <ArrowIcon size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

interface LockedExperimentCardProps {
  copy: HomepageCopy['gallery']['exp02'];
}

export function LockedExperimentCard({ copy }: LockedExperimentCardProps) {
  return (
    <article
      aria-disabled="true"
      className="tds-card-locked w-full flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            dir="ltr"
            className="tds-font-mono text-[12px] font-medium tracking-[0.04em] text-[var(--color-text-muted)]"
          >
            {copy.eyebrow}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-[var(--radius-badge)] bg-[var(--color-bg-paper)] border border-[var(--color-border)] text-[12px] font-medium text-[var(--color-text-muted)]">
            {copy.statusBadge}
          </span>
        </div>

        <h3 className="tds-font-display tds-type-h3 text-[var(--color-text-secondary)] mt-3">
          {copy.title}
        </h3>
        <p
          dir="ltr"
          className="tds-font-en-editorial text-[15px] text-[var(--color-text-muted)] mt-1 text-start"
        >
          {copy.englishTerm}
        </p>

        <hr className="border-0 border-t border-[var(--color-border)] my-4" />

        <p className="tds-type-small text-[var(--color-text-muted)]">
          {copy.teaser}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex items-center gap-2 text-[14px] font-medium text-[var(--color-text-muted)] select-none cursor-default">
        <Lock size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>{copy.footerStatus}</span>
      </div>
    </article>
  );
}
