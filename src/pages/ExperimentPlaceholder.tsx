import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { DISCOVER_COPY } from '../i18n/discoverCopy';
import type { PlatformRoute } from '../types/platform';

interface ExperimentPlaceholderProps {
  route: Exclude<PlatformRoute, 'home' | 'exp01-discover'>;
}

export function ExperimentPlaceholder({ route }: ExperimentPlaceholderProps) {
  const { language, navigate, userInitialGuess } = usePlatform();
  const stageCopy =
    route === 'exp01-explore'
      ? DISCOVER_COPY[language].stagePlaceholders.explore
      : DISCOVER_COPY[language].stagePlaceholders.investigate;
  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <main id="main-content" className="tds-section-pad">
      <div className="tds-container">
        <div className="max-w-[720px] rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
          <p
            dir="ltr"
            className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] text-start"
          >
            {stageCopy.eyebrow}
          </p>

          <h1 className="tds-font-display tds-type-h1 text-[var(--color-text-primary)] mt-3">
            {stageCopy.title}
          </h1>
          <p className="text-[16px] sm:text-[18px] font-medium text-[var(--color-primary)] mt-1">
            {stageCopy.subtitle}
          </p>

          <p className="tds-type-body-lg text-[var(--color-text-secondary)] mt-4">
            {stageCopy.description}
          </p>

          {route === 'exp01-explore' && (
            <div className="mt-5 inline-flex items-center gap-3 rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] px-4 py-2.5">
              <span className="tds-type-small text-[var(--color-text-secondary)]">
                {DISCOVER_COPY[language].stage.beat2.yourEstimateLabel}:
              </span>
              <span
                dir="ltr"
                className="tds-font-mono tds-tabular-nums text-[18px] font-semibold text-[var(--color-primary)]"
              >
                {userInitialGuess}%
              </span>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('exp01-discover')}
              className="tds-btn-primary"
            >
              <BackArrow size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>{stageCopy.backToDiscover}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="tds-btn-secondary"
            >
              <span>{stageCopy.backToHome}</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
