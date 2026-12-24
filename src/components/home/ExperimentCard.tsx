import { ArrowLeft, ArrowLeftRight, ArrowRight } from 'lucide-react';
import { BidiText } from '../common/BidiText';
import type { ExperimentDefinition } from '../../types/phenomenon';
import type { HomepageCopy } from '../../i18n/homepageCopy';
import type { Language } from '../../types/platform';

interface ActiveExperimentCardProps {
  language: Language;
  copy: HomepageCopy['gallery']['exp01'];
  experiment: ExperimentDefinition;
  onStart: () => void;
  onOpenPillar: (
    route: ExperimentDefinition['pillars'][number]['route'],
  ) => void;
}

export function ActiveExperimentCard({
  language,
  copy,
  experiment,
  onStart,
  onOpenPillar,
}: ActiveExperimentCardProps) {
  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;
  const isRtl = language === 'ar';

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

        <h3 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)] mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span>{experiment.title[language]}</span>
          {language === 'ar' && (
            <bdi
              dir="ltr"
              className="tds-font-en-editorial text-[18px] sm:text-[21px] font-normal text-[var(--color-text-secondary)]"
            >
              (Majority Illusion)
            </bdi>
          )}
        </h3>
        <p className="text-[15px] sm:text-[16px] font-medium text-[var(--color-primary)] mt-1">
          {experiment.subtitle[language]}
        </p>

        <p className="tds-type-body text-[var(--color-text-secondary)] mt-3 max-w-[60ch]">
          {experiment.summary[language]}
        </p>

        <div className="flex flex-wrap items-center gap-2 mt-4">
          {copy.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-1 rounded-[var(--radius-badge)] bg-[var(--color-bg-paper)] border border-[var(--color-border)] text-[12px] font-medium text-[var(--color-text-secondary)]"
            >
              <BidiText text={tag} isRtl={isRtl} />
            </span>
          ))}
        </div>

        {/* Clickable 4-Pillar Mini-Roadmap */}
        <div className="mt-5 space-y-2">
          <div className="text-[12px] font-semibold text-[var(--color-text-muted)]">
            {copy.pillarsHeading}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {experiment.pillars.map((pillar, index) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onOpenPillar(pillar.route)}
                className="group min-h-[44px] px-3 py-2 rounded-[var(--radius-button)] bg-[var(--color-bg-paper)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[#F5E7E2]/35 text-start flex items-center justify-between gap-2 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    dir="ltr"
                    className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0"
                  >
                    {experiment.number}.{index + 1}
                  </span>
                  <span className="text-[13px] font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] truncate">
                    {pillar.label[language]}
                  </span>
                </span>
                <ArrowIcon
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] shrink-0 transition-colors"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Visual & Numeric Preview Box (Visible on Desktop & Mobile, Non-Interactive Static Comparison) */}
        <div className="mt-5 rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 sm:gap-7">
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

interface UpcomingResearchRoadmapProps {
  language: Language;
  copy: HomepageCopy['gallery']['exp02'];
}

export function UpcomingResearchRoadmap({
  language,
  copy,
}: UpcomingResearchRoadmapProps) {
  return (
    <aside
      aria-labelledby="upcoming-research-heading"
      className="mt-5 rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4 sm:p-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6">
        <div className="min-w-0">
          <p
            dir="auto"
            className="tds-font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.04em] text-[var(--color-primary)]"
          >
            {copy.roadmapLabel}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mt-1">
            <h3
              id="upcoming-research-heading"
              className="tds-font-display text-[18px] sm:text-[20px] font-semibold text-[var(--color-text-primary)]"
            >
              {copy.title}
            </h3>
            {language === 'ar' && (
              <span
                dir="ltr"
                className="tds-font-en-editorial text-[14px] text-[var(--color-text-secondary)]"
              >
                {copy.englishTerm}
              </span>
            )}
          </div>
        </div>
        <p className="tds-type-small text-[var(--color-text-secondary)] max-w-[62ch]">
          {copy.teaser}
        </p>
      </div>
    </aside>
  );
}
