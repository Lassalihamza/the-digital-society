import { ArrowLeft, ArrowRight, BarChart2, Search, Share2 } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { DISCOVER_COPY } from '../i18n/discoverCopy';
import {
  EXP01_ACTUAL_PREVALENCE_PCT,
  formatEstimationGap,
} from '../data/exp01Network';
import { DiscoverNetworkStage } from '../components/discover/DiscoverNetworkStage';
import { LabStageStepper } from '../components/phenomenon/LabStageStepper';
import { EXPERIMENTS } from '../data/experiments';

export function DiscoverPage() {
  const {
    language,
    navigate,
    userInitialGuess,
    setUserInitialGuess,
    discoverBeat,
    setDiscoverBeat,
  } = usePlatform();

  const copy = DISCOVER_COPY[language];
  const ForwardArrow = language === 'ar' ? ArrowLeft : ArrowRight;
  const estimationGap = formatEstimationGap(
    userInitialGuess,
    EXP01_ACTUAL_PREVALENCE_PCT,
  );

  const explainerIcons = [Search, Share2, BarChart2] as const;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="py-6 sm:py-10 md:py-12 focus:outline-none"
    >
      <div className="tds-container space-y-6 md:space-y-10">
        <LabStageStepper experiment={EXPERIMENTS['majority-illusion']} />

        {/* Section 02: Interactive 3-Beat Storytelling Stage (Hero Focal Card) */}
        <section aria-labelledby="discover-stage-heading">
          <div className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)] overflow-hidden">
            {/* Top Metadata Bar inside Card */}
            <div className="p-5 md:px-7 md:pt-7 pb-4 border-b border-[var(--color-divider)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span
                  dir="ltr"
                  className="tds-font-mono text-[12px] font-semibold tracking-[0.04em] text-[var(--color-primary)]"
                >
                  {copy.stage.eyebrow}
                </span>
                <span
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--color-text-muted)]"
                >
                  <span>
                    {copy.stage.beatCounterPrefix} {discoverBeat}{' '}
                    {copy.stage.beatCounterOf} 3
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    dir="ltr"
                    className="tds-font-mono tds-tabular-nums font-semibold text-[var(--color-text-primary)]"
                  >
                    {discoverBeat} / 3
                  </span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate('exp01-explore')}
                className="inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1 px-1.5"
              >
                <span>{copy.stage.skipToExplore}</span>
                <ForwardArrow size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Main Stage Split: 5-col Canvas + 7-col Narrative */}
            <div className="p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-5">
                <DiscoverNetworkStage beat={discoverBeat} />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                {discoverBeat === 1 && (
                  <div>
                    <h1
                      id="discover-stage-heading"
                      className="tds-font-display text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-[1.35] text-[var(--color-text-primary)]"
                    >
                      {copy.stage.beat1.headline}
                    </h1>

                    {/* Slider & Large Tabular Readout */}
                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                      <div dir="ltr" className="flex-1 flex items-center gap-3">
                        <span className="tds-font-mono tds-tabular-nums text-[12px] font-medium text-[var(--color-text-muted)] shrink-0">
                          0%
                        </span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={1}
                          value={userInitialGuess}
                          aria-label={copy.stage.beat1.sliderAriaLabel}
                          onChange={(event) =>
                            setUserInitialGuess(Number(event.target.value))
                          }
                          className="tds-range-slider flex-1"
                        />
                        <span className="tds-font-mono tds-tabular-nums text-[12px] font-medium text-[var(--color-text-muted)] shrink-0">
                          100%
                        </span>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] px-4 py-2.5 min-w-[116px]">
                        <span className="text-[11px] font-medium text-[var(--color-text-muted)] sm:mb-0.5">
                          {copy.stage.beat1.estimateLabel}
                        </span>
                        <span
                          dir="ltr"
                          className="tds-font-mono tds-tabular-nums text-[30px] sm:text-[34px] font-semibold leading-[1.05] text-[var(--color-primary)]"
                        >
                          {userInitialGuess}%
                        </span>
                      </div>
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setDiscoverBeat(2)}
                        className="tds-btn-primary w-full sm:w-auto"
                      >
                        <span>{copy.stage.beat1.cta}</span>
                        <ForwardArrow
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                )}

                {discoverBeat === 2 && (
                  <div>
                    <h1 id="discover-stage-heading" className="sr-only">
                      {copy.header.subtitle}
                    </h1>

                    {/* Side-by-side Estimate vs Actual Prevalence Comparison */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4">
                        <div className="tds-type-caption text-[var(--color-text-secondary)]">
                          {copy.stage.beat2.yourEstimateLabel}
                        </div>
                        <div
                          dir="ltr"
                          className="tds-font-mono tds-tabular-nums text-[32px] sm:text-[36px] font-semibold leading-[1.1] text-[var(--color-text-primary)] mt-1.5 text-start"
                        >
                          {userInitialGuess}%
                        </div>
                      </div>

                      <div className="rounded-[var(--radius-button)] bg-[var(--color-surface)] border border-[var(--color-border)] border-b-2 border-b-[var(--color-primary)] p-4">
                        <div className="tds-type-caption text-[var(--color-text-secondary)]">
                          {copy.stage.beat2.actualPrevalenceLabel}
                        </div>
                        <div
                          dir="ltr"
                          className="tds-font-mono tds-tabular-nums text-[32px] sm:text-[36px] font-semibold leading-[1.1] text-[var(--color-primary)] mt-1.5 text-start"
                        >
                          {EXP01_ACTUAL_PREVALENCE_PCT}%
                        </div>
                      </div>

                      <div className="rounded-[var(--radius-button)] bg-[var(--color-bg-paper)] border border-[var(--color-border)] p-4 flex sm:flex-col items-center sm:items-start justify-between">
                        <div className="tds-type-caption text-[var(--color-text-secondary)]">
                          {copy.stage.beat2.gapLabel}
                        </div>
                        <span
                          dir="ltr"
                          className="inline-flex items-center px-2.5 py-1 sm:mt-2 rounded-[var(--radius-badge)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono tds-tabular-nums text-[18px] sm:text-[20px] font-semibold text-[var(--color-primary)]"
                        >
                          {estimationGap}
                        </span>
                      </div>
                    </div>

                    <p className="tds-type-body-lg text-[var(--color-text-primary)] mt-5 max-w-[60ch]">
                      {copy.stage.beat2.explanation}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setDiscoverBeat(3)}
                        className="tds-btn-primary w-full sm:w-auto"
                      >
                        <span>{copy.stage.beat2.cta}</span>
                        <ForwardArrow
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                )}

                {discoverBeat === 3 && (
                  <div>
                    <h1
                      id="discover-stage-heading"
                      className="tds-font-display text-[24px] sm:text-[30px] md:text-[34px] font-semibold leading-[1.3] text-[var(--color-text-primary)]"
                    >
                      {copy.stage.beat3.headline}
                    </h1>

                    <p className="tds-type-body-lg text-[var(--color-text-secondary)] mt-4 max-w-[58ch]">
                      {copy.stage.beat3.prompt}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => navigate('exp01-explore')}
                        className="tds-btn-primary w-full sm:w-auto"
                      >
                        <span>{copy.stage.beat3.cta}</span>
                        <ForwardArrow
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom 3-Beat Stepper Strip inside Stage Card */}
            <div
              role="group"
              aria-label={copy.stage.eyebrow}
              className="border-t border-[var(--color-divider)] bg-[var(--color-bg-paper)]/60 grid grid-cols-1 sm:grid-cols-3"
            >
              {copy.stage.tabs.map((tab) => {
                const isActive = discoverBeat === tab.beat;
                return (
                  <button
                    key={tab.beat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setDiscoverBeat(tab.beat)}
                    className={`min-h-[48px] px-4 py-3 flex items-center justify-center gap-2.5 text-[13px] sm:text-[14px] border-b sm:border-b-0 sm:border-e border-[var(--color-divider)] last:border-b-0 last:sm:border-e-0 cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-[var(--color-surface)] font-semibold text-[var(--color-text-primary)]'
                        : 'bg-transparent font-normal text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]/60 hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        isActive
                          ? 'bg-[var(--color-primary)]'
                          : 'bg-[var(--color-border)]'
                      }`}
                    />
                    <span
                      dir="ltr"
                      className="tds-font-mono tds-tabular-nums text-[12px] text-[var(--color-primary)] font-semibold"
                    >
                      {tab.number}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 03: Simplified 3-Column Explainer («فهم الظاهرة ببساطة») */}
        <section
          aria-labelledby="discover-explainer-heading"
          className="pt-2 border-t border-[var(--color-divider)]"
        >
          <h2
            id="discover-explainer-heading"
            className="tds-font-display tds-type-h2 text-[var(--color-text-primary)] text-center mb-8"
          >
            {copy.explainer.heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
            {copy.explainer.items.map((item, idx) => {
              const Icon = explainerIcons[idx];
              return (
                <article
                  key={item.number}
                  className="pb-6 md:pb-0 border-b md:border-b-0 md:border-e border-[var(--color-divider)] last:border-b-0 last:border-e-0 md:px-6 first:md:ps-0 last:md:pe-0 flex items-start gap-4"
                >
                  <div
                    aria-hidden="true"
                    className="w-10 h-10 rounded-full bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.75}
                      className="text-[var(--color-primary)]"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span
                        dir="ltr"
                        className="tds-font-mono tds-tabular-nums text-[14px] font-semibold text-[var(--color-primary)]"
                      >
                        {item.number}
                      </span>
                      <span aria-hidden="true" className="text-[var(--color-text-muted)]">
                        ·
                      </span>
                      <h3 className="tds-font-display tds-type-h3 text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="tds-type-body text-[var(--color-text-secondary)] mt-2">
                      {item.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 04: Clean Solid Bridge Banner (Zero decorative skyline/artwork) */}
        <section aria-label={copy.bridge.label}>
          <button
            type="button"
            onClick={() => navigate('exp01-explore')}
            className="w-full min-h-[56px] px-6 py-4 rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-secondary-soft)] active:bg-[var(--color-secondary-active)] border border-[var(--color-border)] text-[var(--color-text-primary)] font-medium text-[15px] sm:text-[16px] flex items-center justify-center gap-2.5 cursor-pointer transition-colors"
          >
            <span>{copy.bridge.label}</span>
            <ForwardArrow size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </section>
      </div>
    </main>
  );
}
