import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  EXP01_DEFAULT_POV_NODE_ID,
  EXP01_MAX_CHALLENGE_VOICES,
  EXP01_NETWORK,
  HUB_IDS,
  RANDOM_10_IDS,
} from '../data/exp01Network';
import { EXPLORE_COPY } from '../i18n/exploreCopy';
import { computeNetworkSummaryMetrics } from '../utils/majorityIllusionMath';
import { AnimatedNumber } from '../components/common/AnimatedNumber';
import { ExploreNetworkCanvas } from '../components/explore/ExploreNetworkCanvas';
import { PovInspectorCard } from '../components/explore/PovInspectorCard';

export function ExplorePage() {
  const {
    language,
    navigate,
    exp01ActiveNodeIds,
    setExp01ActiveNodeIds,
    exp01Strategy,
    setExp01Strategy,
    selectedPovNodeId,
    setSelectedPovNodeId,
  } = usePlatform();

  const [limitNotice, setLimitNotice] = useState(false);

  const copy = EXPLORE_COPY[language];
  const ForwardArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const metrics = useMemo(
    () => computeNetworkSummaryMetrics(EXP01_NETWORK.nodes, exp01ActiveNodeIds),
    [exp01ActiveNodeIds],
  );

  const selectedNode =
    selectedPovNodeId !== null
      ? EXP01_NETWORK.nodes[selectedPovNodeId] ?? null
      : null;

  const isQuickCompareActive = exp01Strategy === 'hubs' || exp01Strategy === 'random';

  const handleSelectQuickCompareTab = () => {
    if (isQuickCompareActive) return;
    setLimitNotice(false);
    setExp01Strategy('random');
    setExp01ActiveNodeIds(new Set<number>(RANDOM_10_IDS));
  };

  const handleSelectChallengeTab = () => {
    if (exp01Strategy === 'manual') return;
    setLimitNotice(false);
    setExp01Strategy('manual');
    setExp01ActiveNodeIds(new Set<number>());
  };

  const handleSetHubs = () => {
    setLimitNotice(false);
    setExp01Strategy('hubs');
    setExp01ActiveNodeIds(new Set<number>(HUB_IDS));
  };

  const handleSetRandom = () => {
    setLimitNotice(false);
    setExp01Strategy('random');
    setExp01ActiveNodeIds(new Set<number>(RANDOM_10_IDS));
  };

  const handleReset = () => {
    setLimitNotice(false);
    setExp01Strategy('random');
    setExp01ActiveNodeIds(new Set<number>(RANDOM_10_IDS));
    setSelectedPovNodeId(EXP01_DEFAULT_POV_NODE_ID);
  };

  const handleNodeInteraction = (nodeId: number) => {
    setSelectedPovNodeId(nodeId);

    if (exp01Strategy !== 'manual') {
      return;
    }

    const next = new Set(exp01ActiveNodeIds);
    if (next.has(nodeId)) {
      next.delete(nodeId);
      setLimitNotice(false);
      setExp01ActiveNodeIds(next);
      return;
    }

    if (next.size >= EXP01_MAX_CHALLENGE_VOICES) {
      setLimitNotice(true);
      return;
    }

    next.add(nodeId);
    setLimitNotice(false);
    setExp01ActiveNodeIds(next);
  };

  const handleTryAgain = () => {
    setLimitNotice(false);
    setExp01ActiveNodeIds(new Set<number>());
  };

  const handleShowHubSolution = () => {
    setLimitNotice(false);
    setExp01ActiveNodeIds(new Set<number>(HUB_IDS));
  };

  const isChallengeWon =
    exp01Strategy === 'manual' &&
    metrics.localMajorityPct > 50 &&
    metrics.activeCount <= EXP01_MAX_CHALLENGE_VOICES;
  const isChallengeExhausted =
    exp01Strategy === 'manual' &&
    metrics.activeCount === EXP01_MAX_CHALLENGE_VOICES &&
    metrics.localMajorityPct <= 50;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="py-6 sm:py-8 md:py-10 focus:outline-none"
    >
      <div className="tds-container space-y-6 md:space-y-8">
        {/* Section 01: Top Dual KPI Comparison Strip */}
        <section aria-label={copy.kpi.actualPrevalenceLabel}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* KPI 1 — Actual Prevalence */}
            <div className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 md:p-5 shadow-[var(--shadow-card)]">
              <div className="text-[14px] font-medium text-[var(--color-text-secondary)]">
                {copy.kpi.actualPrevalenceLabel}
              </div>
              <div
                dir="ltr"
                className="tds-type-metric text-[var(--color-text-primary)] mt-2 text-start"
              >
                <AnimatedNumber value={metrics.actualPrevalencePct} suffix="%" />
              </div>
              <div
                dir="ltr"
                className="tds-font-mono tds-tabular-nums text-[12px] text-[var(--color-text-muted)] mt-1.5 text-start"
              >
                {copy.kpi.actualPrevalenceSub(metrics.activeCount)}
              </div>
            </div>

            {/* KPI 2 — Local Majority Exposure (2px Terracotta bottom border) */}
            <div className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] border-b-2 border-b-[var(--color-primary)] p-4 md:p-5 shadow-[var(--shadow-card)]">
              <div className="text-[14px] font-semibold text-[var(--color-primary)]">
                {copy.kpi.localMajorityLabel}
              </div>
              <div
                dir="ltr"
                className="tds-type-metric text-[var(--color-primary)] mt-2 text-start"
              >
                <AnimatedNumber value={metrics.localMajorityPct} suffix="%" />
              </div>
              <div className="text-[12px] text-[var(--color-text-secondary)] mt-1.5">
                {copy.kpi.localMajoritySub(metrics.localMajorityCount)}
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Main Interactive Workspace (Fluid 1fr Canvas + 380px Sidebar) */}
        <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-6 items-start">
          {/* Network Canvas Card (Start / Right in RTL, Left in LTR) */}
          <div className="min-w-0">
            <ExploreNetworkCanvas
              language={language}
              copy={copy.canvas}
              nodes={EXP01_NETWORK.nodes}
              edges={EXP01_NETWORK.edges}
              activeNodeIds={exp01ActiveNodeIds}
              localMajorityIds={metrics.localMajorityIds}
              selectedNodeId={selectedPovNodeId}
              strategy={exp01Strategy}
              onSelectNode={handleNodeInteraction}
              onReset={handleReset}
            />
          </div>

          {/* Control & POV Sidebar (End / Left in RTL, Right in LTR) */}
          <aside className="min-w-0 space-y-5">
            {/* Card 1 — Experiment Controls */}
            <div className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)]">
              {/* Always Side-by-Side 2-Tab Switcher (Desktop & Mobile 390px) */}
              <div
                role="tablist"
                aria-label={copy.controls.tabsAriaLabel}
                className="grid grid-cols-2 gap-1 p-1 rounded-[var(--radius-button)] bg-[var(--color-surface-muted)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isQuickCompareActive}
                  onClick={handleSelectQuickCompareTab}
                  className={`min-h-[44px] px-2 py-2 rounded-[var(--radius-button)] text-[12px] sm:text-[13px] transition-colors cursor-pointer leading-[1.3] ${
                    isQuickCompareActive
                      ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)] font-semibold'
                      : 'bg-transparent text-[var(--color-text-secondary)] font-normal hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {copy.controls.quickCompareTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isQuickCompareActive}
                  onClick={handleSelectChallengeTab}
                  className={`min-h-[44px] px-2 py-2 rounded-[var(--radius-button)] text-[12px] sm:text-[13px] transition-colors cursor-pointer leading-[1.3] ${
                    !isQuickCompareActive
                      ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)] font-semibold'
                      : 'bg-transparent text-[var(--color-text-secondary)] font-normal hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {copy.controls.challengeTab}
                </button>
              </div>

              {isQuickCompareActive ? (
                <div className="mt-4 space-y-2.5">
                  <button
                    type="button"
                    aria-pressed={exp01Strategy === 'random'}
                    onClick={handleSetRandom}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-[var(--radius-button)] text-[14px] font-medium border transition-colors cursor-pointer ${
                      exp01Strategy === 'random'
                        ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)] border-[var(--color-primary)]'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]'
                    }`}
                  >
                    {copy.controls.quickCompare.randomBtn}
                  </button>

                  <div className="space-y-1.5">
                    {exp01Strategy === 'random' && (
                      <div className="rounded-[var(--radius-button)] bg-[var(--color-error-banner-bg)] border border-[var(--color-error-banner-border)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--color-primary)] text-center">
                        {copy.controls.quickCompare.hubsFlipPrompt}
                      </div>
                    )}
                    <button
                      type="button"
                      aria-pressed={exp01Strategy === 'hubs'}
                      onClick={handleSetHubs}
                      className={`w-full min-h-[44px] px-4 py-2.5 rounded-[var(--radius-button)] text-[14px] font-medium border transition-colors cursor-pointer ${
                        exp01Strategy === 'hubs'
                          ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)] border-[var(--color-primary)]'
                          : 'bg-[var(--color-surface)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]'
                      }`}
                    >
                      {copy.controls.quickCompare.hubsBtn}
                    </button>
                  </div>

                  {/* Live Media-Interpretation Takeaway Box */}
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-3 rounded-e-[var(--radius-button)] bg-[var(--color-surface-muted)] border-s-2 border-s-[var(--color-primary)] p-3 text-[13px] leading-[1.6] text-[var(--color-text-primary)]"
                  >
                    {metrics.localMajorityPct > 50
                      ? copy.controls.quickCompare.mediaImpactHigh
                      : copy.controls.quickCompare.mediaImpactLow}
                  </div>

                  <p className="text-[12px] leading-[1.55] text-[var(--color-text-secondary)] text-center pt-1">
                    {copy.controls.quickCompare.insightCaption}
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-primary)]">
                      <span>{copy.controls.challenge.voicesUsedLabel}</span>
                      <span
                        dir="ltr"
                        className="tds-font-mono tds-tabular-nums font-semibold text-[var(--color-primary)]"
                      >
                        {metrics.activeCount} / {EXP01_MAX_CHALLENGE_VOICES}
                      </span>
                    </div>

                    <span className="inline-flex items-center px-2 py-0.5 rounded-[var(--radius-badge)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[11px] font-medium text-[var(--color-text-secondary)]">
                      {copy.controls.challenge.goalBadge}
                    </span>
                  </div>

                  {limitNotice && (
                    <div
                      role="status"
                      className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] px-3 py-2 text-[12px] font-medium text-[var(--color-warning)]"
                    >
                      {copy.controls.challenge.limitReachedNotice}
                    </div>
                  )}

                  {isChallengeWon ? (
                    <div
                      role="status"
                      className="rounded-[var(--radius-button)] bg-[var(--color-secondary-soft)] border border-[var(--color-secondary)] p-3 text-[13px] leading-[1.55] text-[var(--color-success)] font-medium"
                    >
                      {copy.controls.challenge.successMessage(
                        metrics.localMajorityPct,
                        metrics.activeCount,
                      )}
                    </div>
                  ) : isChallengeExhausted ? (
                    <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-3 space-y-3">
                      <p className="text-[13px] leading-[1.55] text-[var(--color-text-primary)]">
                        {copy.controls.challenge.exhaustedMessage(
                          metrics.localMajorityPct,
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={handleShowHubSolution}
                        className="w-full min-h-[40px] px-3 py-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverted)] text-[13px] font-medium transition-colors cursor-pointer"
                      >
                        {copy.controls.challenge.showHubSolutionBtn}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[12px] text-[var(--color-text-secondary)]">
                        <span>
                          {copy.controls.challenge.progressLabel(
                            metrics.localMajorityPct,
                          )}
                        </span>
                      </div>
                      <progress
                        value={Math.min(50, metrics.localMajorityPct)}
                        max={50}
                        aria-label={copy.controls.challenge.progressLabel(
                          metrics.localMajorityPct,
                        )}
                        className="tds-challenge-progress block"
                      />
                    </div>
                  )}

                  {metrics.activeCount > 0 && (
                    <button
                      type="button"
                      onClick={handleTryAgain}
                      className="w-full min-h-[40px] px-3 py-2 rounded-[var(--radius-button)] border border-[var(--color-secondary)] bg-[var(--color-surface)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] text-[13px] font-medium transition-colors cursor-pointer"
                    >
                      {copy.controls.challenge.clearBtn}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Card 2 — POV Mode · عدسة الفرد */}
            <PovInspectorCard
              copy={copy.pov}
              selectedNode={selectedNode}
              allNodes={EXP01_NETWORK.nodes}
              activeNodeIds={exp01ActiveNodeIds}
              onClose={() => setSelectedPovNodeId(null)}
            />
          </aside>
        </section>

        {/* Section 03: Bottom Bridge Action Strip */}
        <section className="rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <p className="text-[16px] font-semibold text-[var(--color-text-primary)]">
            {copy.bridge.prompt}
          </p>

          <button
            type="button"
            onClick={() => navigate('exp01-investigate')}
            className="tds-btn-primary shrink-0"
          >
            <span>{copy.bridge.ctaLabel}</span>
            <ForwardArrow size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </section>
      </div>
    </main>
  );
}
