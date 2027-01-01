import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Monitor, Pin, PinOff, RefreshCw } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  EXP01_SEED,
  HUB_IDS,
  applyAssortativityRewiring,
  buildInvestigateNetwork,
  selectActiveNodesByStrategy,
  type ActivationStrategy,
  type AssortativityMode,
  type NetworkTopology,
} from '../data/exp01Network';
import { INVESTIGATE_COPY } from '../i18n/investigateCopy';
import { LAB_GUIDE_COPY, type LabGuidePresetId } from '../i18n/labGuideCopy';
import {
  computeDistortionCurve,
  computeInvestigateMetrics,
  computeLocalExposureHistogram,
  formatSeed4,
} from '../utils/majorityIllusionMath';
import {
  buildInvestigateShareUrl,
  downloadCsvFile,
  generateInvestigateCsv,
  parseInvestigateUrlParams,
} from '../utils/investigateExport';
import { InvestigateControlsCard } from '../components/investigate/InvestigateControlsCard';
import { InvestigateNetworkCanvas } from '../components/investigate/InvestigateNetworkCanvas';
import { ScientificMetricsColumn } from '../components/investigate/ScientificMetricsColumn';
import { StructuralDiagnosisCard } from '../components/investigate/StructuralDiagnosisCard';
import { AnalyticsChartsRow } from '../components/investigate/AnalyticsChartsRow';
import {
  SnapshotDiffCard,
  type LabSnapshot,
} from '../components/investigate/SnapshotDiffCard';
import {
  InstructorLectureBar,
  type LecturePresetId,
  type LectureStep,
} from '../components/investigate/InstructorLectureBar';
import { InvestigateAcademicFooter } from '../components/investigate/InvestigateAcademicFooter';
import { LabGuideDrawer } from '../components/investigate/LabGuideDrawer';
import { LabStageStepper } from '../components/phenomenon/LabStageStepper';
import { EXPERIMENTS } from '../data/experiments';

import type { PhenomenonLabPreset } from '../types/phenomenon';

function getInitialLabState(
  fallbackStrategy: ActivationStrategy,
  fallbackActiveIds: ReadonlySet<number>,
  preset: PhenomenonLabPreset | null,
) {
  const parsed =
    typeof window !== 'undefined'
      ? parseInvestigateUrlParams(window.location.search)
      : null;

  const hasExplicitLabUrl =
    typeof window !== 'undefined' &&
    (() => {
      try {
        const sp = new URLSearchParams(window.location.search);
        return (
          sp.get('view') === 'investigate' ||
          sp.has('net') ||
          sp.has('assort') ||
          sp.has('strat') ||
          sp.has('seed')
        );
      } catch {
        return false;
      }
    })();

  if (parsed && hasExplicitLabUrl) {
    const base = buildInvestigateNetwork(parsed.topology, parsed.seed);
    const rewired = applyAssortativityRewiring(
      base,
      parsed.assortativity,
      parsed.seed,
    );
    const active = selectActiveNodesByStrategy({
      nodes: rewired.nodes,
      topology: parsed.topology,
      seed: parsed.seed,
      strategy: parsed.strategy,
      targetCount: parsed.prevalencePct,
    });
    return {
      topology: parsed.topology,
      assortativity: parsed.assortativity,
      seed: parsed.seed,
      strategy: parsed.strategy,
      prevalencePct: parsed.prevalencePct,
      activeNodeIds: active,
      isXRayMode: parsed.isXRayMode,
    };
  }

  if (preset) {
    const base = buildInvestigateNetwork(preset.topology, EXP01_SEED);
    const rewired = applyAssortativityRewiring(
      base,
      preset.assortativity,
      EXP01_SEED,
    );
    const active = selectActiveNodesByStrategy({
      nodes: rewired.nodes,
      topology: preset.topology,
      seed: EXP01_SEED,
      strategy: preset.strategy,
      targetCount: preset.prevalence,
    });
    return {
      topology: preset.topology,
      assortativity: preset.assortativity,
      seed: EXP01_SEED,
      strategy: preset.strategy,
      prevalencePct: preset.prevalence,
      activeNodeIds: active,
      isXRayMode: preset.xRay,
    };
  }

  const initialPrevalence =
    fallbackActiveIds.size > 0 ? fallbackActiveIds.size : 10;
  return {
    topology: 'scale-free' as NetworkTopology,
    assortativity: 'default' as AssortativityMode,
    seed: EXP01_SEED,
    strategy: fallbackStrategy,
    prevalencePct: initialPrevalence,
    activeNodeIds: new Set<number>(fallbackActiveIds),
    isXRayMode: false,
  };
}

export function InvestigatePage() {
  const {
    language,
    navigate,
    isInstructorMode,
    setIsInstructorMode,
    exp01ActiveNodeIds,
    exp01Strategy,
    activeLabPreset,
  } = usePlatform();

  const copy = INVESTIGATE_COPY[language];
  const labGuideCopy = LAB_GUIDE_COPY[language];
  const [isLabGuideOpen, setIsLabGuideOpen] = useState<boolean>(false);

  const [initial] = useState(() =>
    getInitialLabState(exp01Strategy, exp01ActiveNodeIds, activeLabPreset),
  );

  const [topology, setTopology] = useState<NetworkTopology>(initial.topology);
  const [assortativity, setAssortativity] = useState<AssortativityMode>(
    initial.assortativity,
  );
  const [seed, setSeed] = useState<number>(initial.seed);
  const [seedInput, setSeedInput] = useState<string>(formatSeed4(initial.seed));
  const [strategy, setStrategy] = useState<ActivationStrategy>(initial.strategy);
  const [prevalencePct, setPrevalencePct] = useState<number>(
    initial.prevalencePct,
  );
  const [activeNodeIds, setActiveNodeIds] = useState<Set<number>>(
    initial.activeNodeIds,
  );
  const [isXRayMode, setIsXRayMode] = useState<boolean>(initial.isXRayMode);

  // Histogram hover -> Canvas highlight
  const [hoveredBinNodeIds, setHoveredBinNodeIds] =
    useState<ReadonlySet<number> | null>(null);

  // Tool D: Snapshot A Pinning
  const [snapshotA, setSnapshotA] = useState<LabSnapshot | null>(null);

  // Classroom Projection Mode state (compact 4-step flow)
  const [lectureStep, setLectureStep] = useState<LectureStep>(1);
  const [isRealityHidden, setIsRealityHidden] = useState<boolean>(false);
  const [pollEstimateInput, setPollEstimateInput] = useState<string>('65');
  const [hasRevealedPoll, setHasRevealedPoll] = useState<boolean>(false);

  // Memoize base network, assortativity rewiring, and 40-trial curve independently
  // so prevalence sliders, X-Ray, and histogram hovers remain < 2ms.
  const baseNetwork = useMemo(
    () => buildInvestigateNetwork(topology, seed),
    [topology, seed],
  );

  const network = useMemo(
    () => applyAssortativityRewiring(baseNetwork, assortativity, seed),
    [baseNetwork, assortativity, seed],
  );

  const distortionCurve = useMemo(
    () => computeDistortionCurve(network.nodes, seed, 40),
    [network.nodes, seed],
  );

  const metrics = useMemo(
    () => computeInvestigateMetrics(network.nodes, activeNodeIds),
    [network.nodes, activeNodeIds],
  );

  const histogramBins = useMemo(
    () => computeLocalExposureHistogram(network.nodes, activeNodeIds),
    [network.nodes, activeNodeIds],
  );

  const seedFormatted = formatSeed4(seed);

  // Keyboard shortcut: Shift + I toggles Instructor Mode (ignored while typing in inputs)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!event.shiftKey || (event.key !== 'I' && event.key !== 'i')) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      setIsInstructorMode(!isInstructorMode);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isInstructorMode, setIsInstructorMode]);

  const applySimulationUpdate = useCallback(
    (params: {
      nextTopology: NetworkTopology;
      nextAssortativity: AssortativityMode;
      nextSeed: number;
      nextStrategy: ActivationStrategy;
      nextPrevalencePct: number;
      currentActive?: ReadonlySet<number>;
    }) => {
      const {
        nextTopology,
        nextAssortativity,
        nextSeed,
        nextStrategy,
        nextPrevalencePct,
        currentActive,
      } = params;
      const base = buildInvestigateNetwork(nextTopology, nextSeed);
      const graph = applyAssortativityRewiring(base, nextAssortativity, nextSeed);
      const nextActive = selectActiveNodesByStrategy({
        nodes: graph.nodes,
        topology: nextTopology,
        seed: nextSeed,
        strategy: nextStrategy,
        targetCount: nextPrevalencePct,
        currentActiveIds: currentActive,
      });
      setTopology(nextTopology);
      setAssortativity(nextAssortativity);
      setSeed(nextSeed);
      setSeedInput(formatSeed4(nextSeed));
      setStrategy(nextStrategy);
      setPrevalencePct(nextPrevalencePct);
      setActiveNodeIds(nextActive);
    },
    [],
  );

  const handleTopologyChange = (nextTopology: NetworkTopology) => {
    if (nextTopology === topology) return;
    applySimulationUpdate({
      nextTopology,
      nextAssortativity: assortativity,
      nextSeed: seed,
      nextStrategy: strategy,
      nextPrevalencePct: activeNodeIds.size || prevalencePct,
      currentActive: activeNodeIds,
    });
  };

  const handleAssortativityChange = (nextAssortativity: AssortativityMode) => {
    if (nextAssortativity === assortativity) return;
    applySimulationUpdate({
      nextTopology: topology,
      nextAssortativity,
      nextSeed: seed,
      nextStrategy: strategy,
      nextPrevalencePct: activeNodeIds.size || prevalencePct,
      currentActive: activeNodeIds,
    });
  };

  const handleStrategyChange = (nextStrategy: ActivationStrategy) => {
    if (nextStrategy === strategy) return;
    const preservedK = activeNodeIds.size;
    if (nextStrategy === 'manual') {
      setStrategy('manual');
      setPrevalencePct(preservedK);
      return;
    }
    applySimulationUpdate({
      nextTopology: topology,
      nextAssortativity: assortativity,
      nextSeed: seed,
      nextStrategy,
      nextPrevalencePct: preservedK,
      currentActive: activeNodeIds,
    });
  };

  const handlePrevalenceChange = (nextPct: number) => {
    const clampedPct = Math.min(35, Math.max(5, Math.round(nextPct)));
    applySimulationUpdate({
      nextTopology: topology,
      nextAssortativity: assortativity,
      nextSeed: seed,
      nextStrategy: strategy,
      nextPrevalencePct: clampedPct,
      currentActive: activeNodeIds,
    });
  };

  const commitSeedValue = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    const parsed = digits.length > 0 ? Number.parseInt(digits, 10) : EXP01_SEED;
    const validSeed = Number.isFinite(parsed)
      ? Math.min(9999, Math.max(0, parsed))
      : EXP01_SEED;

    if (validSeed === seed) {
      setSeedInput(formatSeed4(seed));
      return;
    }

    applySimulationUpdate({
      nextTopology: topology,
      nextAssortativity: assortativity,
      nextSeed: validSeed,
      nextStrategy: strategy,
      nextPrevalencePct: activeNodeIds.size || prevalencePct,
      currentActive: activeNodeIds,
    });
  };

  const handleNewSeed = () => {
    const nextSeed = (seed * 73 + 137) % 10000;
    const safeNext = nextSeed === seed ? (seed + 111) % 10000 : nextSeed;
    applySimulationUpdate({
      nextTopology: topology,
      nextAssortativity: assortativity,
      nextSeed: safeNext,
      nextStrategy: strategy,
      nextPrevalencePct: activeNodeIds.size || prevalencePct,
      currentActive: activeNodeIds,
    });
  };

  const handleToggleManualNode = (nodeId: number) => {
    if (strategy !== 'manual' || isRealityHidden) return;
    setActiveNodeIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      setPrevalencePct(next.size);
      return next;
    });
  };

  const handleReset = () => {
    setTopology('scale-free');
    setAssortativity('default');
    setSeed(EXP01_SEED);
    setSeedInput(formatSeed4(EXP01_SEED));
    setStrategy('hubs');
    setPrevalencePct(10);
    setActiveNodeIds(new Set<number>(HUB_IDS));
    setIsXRayMode(false);
    setIsRealityHidden(false);
    setHasRevealedPoll(false);
    setLectureStep(1);
    setHoveredBinNodeIds(null);
  };

  const handlePinSnapshotA = () => {
    setSnapshotA({
      topology,
      assortativity,
      strategy,
      seed,
      metrics,
    });
  };

  const handleToggleInstructorMode = () => {
    const next = !isInstructorMode;
    setIsInstructorMode(next);
    if (!next) {
      setIsRealityHidden(false);
      setHasRevealedPoll(false);
      setLectureStep(1);
    }
  };

  const handleApplyPreset = (presetId: LecturePresetId) => {
    setIsRealityHidden(false);
    setHasRevealedPoll(false);
    setIsXRayMode(false);
    setLectureStep(1);
    if (presetId === 'random10') {
      applySimulationUpdate({
        nextTopology: 'scale-free',
        nextAssortativity: 'default',
        nextSeed: EXP01_SEED,
        nextStrategy: 'random',
        nextPrevalencePct: 10,
      });
    } else if (presetId === 'hubs10') {
      applySimulationUpdate({
        nextTopology: 'scale-free',
        nextAssortativity: 'default',
        nextSeed: EXP01_SEED,
        nextStrategy: 'hubs',
        nextPrevalencePct: 10,
      });
    } else {
      applySimulationUpdate({
        nextTopology: 'erdos-renyi',
        nextAssortativity: 'default',
        nextSeed: EXP01_SEED,
        nextStrategy: 'hubs',
        nextPrevalencePct: 10,
      });
    }
  };

  const handleApplyGuidePreset = (presetId: LabGuidePresetId) => {
    setIsRealityHidden(false);
    setHasRevealedPoll(false);
    setHoveredBinNodeIds(null);
    if (presetId === 'high-illusion') {
      setIsXRayMode(true);
      applySimulationUpdate({
        nextTopology: 'scale-free',
        nextAssortativity: 'default',
        nextSeed: seed,
        nextStrategy: 'hubs',
        nextPrevalencePct: 10,
      });
    } else if (presetId === 'echo-chamber') {
      setIsXRayMode(false);
      applySimulationUpdate({
        nextTopology: 'scale-free',
        nextAssortativity: 'assortative',
        nextSeed: seed,
        nextStrategy: 'hubs',
        nextPrevalencePct: 10,
      });
    } else {
      setIsXRayMode(false);
      applySimulationUpdate({
        nextTopology: 'erdos-renyi',
        nextAssortativity: 'default',
        nextSeed: seed,
        nextStrategy: 'hubs',
        nextPrevalencePct: 10,
      });
    }
  };

  const handleRevealWithXRay = () => {
    const parsed = Number.parseInt(pollEstimateInput, 10);
    const clamped = Number.isFinite(parsed)
      ? Math.min(100, Math.max(0, parsed))
      : 65;
    setPollEstimateInput(String(clamped));
    setIsRealityHidden(false);
    setIsXRayMode(true);
    setHasRevealedPoll(true);
    setLectureStep(3);
  };

  const handleSelectLectureStep = (step: LectureStep) => {
    setLectureStep(step);
    if (step === 1) {
      setIsRealityHidden(false);
      setHasRevealedPoll(false);
      setIsXRayMode(false);
    } else if (step === 2) {
      setIsRealityHidden(true);
      setHasRevealedPoll(false);
      setIsXRayMode(false);
    } else if (step === 3) {
      handleRevealWithXRay();
    } else {
      setIsRealityHidden(false);
      setIsXRayMode(false);
    }
  };

  const handlePollCommit = () => {
    const parsed = Number.parseInt(pollEstimateInput, 10);
    const clamped = Number.isFinite(parsed)
      ? Math.min(100, Math.max(0, parsed))
      : 65;
    setPollEstimateInput(String(clamped));
  };

  const handleBuildShareUrl = () =>
    buildInvestigateShareUrl({
      topology,
      assortativity,
      strategy,
      prevalencePct: activeNodeIds.size,
      seed,
      isXRayMode,
    });

  const handleExportCsv = () => {
    const csv = generateInvestigateCsv({
      topology,
      assortativity,
      strategy,
      seed,
      nodes: network.nodes,
      activeNodeIds,
      metrics,
    });
    downloadCsvFile(`the-digital-society-seed-${seedFormatted}.csv`, csv);
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      data-contrast={isInstructorMode ? 'classroom' : undefined}
      className={`w-full max-w-full overflow-x-clip ${
        isInstructorMode ? 'py-4 sm:py-5' : 'py-6 sm:py-8 md:py-10'
      } focus:outline-none`}
    >
      <div
        className={`tds-container w-full mx-auto px-4 sm:px-6 lg:px-8 overflow-x-clip ${
          isInstructorMode
            ? 'tds-container--projector max-w-[1680px] space-y-4'
            : 'max-w-[1160px] space-y-6 md:space-y-8'
        }`}
      >
        <LabStageStepper experiment={EXPERIMENTS['majority-illusion']} />

        {/* Section 01: Stage Header & Pin Snapshot A + Instructor Mode Trigger Bar */}
        <section className="min-w-0 max-w-full flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[var(--color-border)]">
          <div className="min-w-0 max-w-full space-y-0.5">
            <div className="tds-font-mono text-[12px] font-semibold tracking-[0.04em] text-[var(--color-primary)] text-start">
              {copy.header.eyebrow}
            </div>
            <h2 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]">
              {copy.header.title}
            </h2>
          </div>

          <div className="min-w-0 w-full max-w-full md:w-auto flex flex-col items-start md:items-end gap-1 md:shrink-0">
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {snapshotA === null ? (
                <button
                  type="button"
                  onClick={handlePinSnapshotA}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-[var(--radius-button)] text-[13px] font-medium border border-[var(--color-secondary)] text-[var(--color-secondary)] bg-transparent hover:bg-[var(--color-secondary-soft)] transition-colors cursor-pointer"
                >
                  <Pin size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{copy.header.pinSnapshotBtn}</span>
                </button>
              ) : (
                <div className="inline-flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePinSnapshotA}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[var(--radius-button)] text-[13px] font-medium border border-[var(--color-secondary)] text-[var(--color-secondary)] bg-transparent hover:bg-[var(--color-secondary-soft)] transition-colors cursor-pointer"
                  >
                    <RefreshCw size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.header.updateSnapshotBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSnapshotA(null)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[var(--radius-button)] text-[13px] font-medium bg-[var(--color-primary-soft)] text-[var(--color-error)] border border-[var(--color-primary-line)] hover:bg-[var(--color-primary-line)] transition-colors cursor-pointer"
                  >
                    <PinOff size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.header.unpinSnapshotBtn}</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                aria-expanded={isLabGuideOpen}
                onClick={() => setIsLabGuideOpen((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-[4px] text-[13px] font-medium border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] transition-colors cursor-pointer ${
                  isLabGuideOpen ? 'bg-[var(--color-secondary-soft)]' : 'bg-transparent'
                }`}
              >
                <BookOpen size={17} strokeWidth={1.75} aria-hidden="true" />
                <span>{labGuideCopy.triggerLabel}</span>
              </button>

              <button
                type="button"
                aria-pressed={isInstructorMode}
                onClick={handleToggleInstructorMode}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[var(--radius-button)] text-[13px] font-medium border transition-colors cursor-pointer ${
                  isInstructorMode
                    ? 'bg-[var(--color-secondary)] text-[var(--color-text-inverted)] border-[var(--color-secondary)] hover:opacity-95'
                    : 'bg-transparent text-[var(--color-secondary)] border-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)]'
                }`}
              >
                <Monitor size={17} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {isInstructorMode
                    ? copy.header.instructorExitBtn
                    : copy.header.instructorEnterBtn}
                </span>
              </button>
            </div>
            <span
              dir="ltr"
              className="hidden md:inline-block tds-font-mono text-[11px] text-[var(--color-text-muted)]"
            >
              {copy.header.shortcutHint}
            </span>
          </div>
        </section>

        {/* Section 03 (Conditional): Ultra-Compact Classroom Projection Mode Bar */}
        {isInstructorMode && (
          <div className="min-w-0 w-full max-w-full [&>section]:min-w-0 [&>section]:max-w-full max-sm:[&_div.flex]:flex-wrap max-sm:[&_p]:whitespace-normal max-sm:[&_p]:min-w-0">
            <InstructorLectureBar
              language={language}
              copy={copy.instructor}
              lectureStep={lectureStep}
              topology={topology}
              assortativity={assortativity}
              strategy={strategy}
              prevalencePct={metrics.activeCount}
              seed={seed}
              actualPrevalencePct={metrics.actualPrevalencePct}
              isRealityHidden={isRealityHidden}
              pollEstimateInput={pollEstimateInput}
              hasRevealedPoll={hasRevealedPoll}
              onSelectLectureStep={handleSelectLectureStep}
              onApplyPreset={handleApplyPreset}
              onRevealWithXRay={handleRevealWithXRay}
              onPollEstimateChange={setPollEstimateInput}
              onPollEstimateCommit={handlePollCommit}
            />
          </div>
        )}

        {/* Section 02: Main 3-Column Analytical Workspace (310px | 1fr | 310px on XL, 280px | 1fr | 270px on LG) */}
        <section className="min-w-0 max-w-full grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)_270px] xl:grid-cols-[310px_minmax(0,1fr)_310px] gap-4 xl:gap-6 items-stretch">
          {/* Column 1 (Start / Right in RTL): Variables & Controls */}
          <div className="min-w-0 w-full max-w-full order-2 lg:order-1 [&>section]:min-w-0 [&>section]:max-w-full max-sm:[&>section]:p-4 max-sm:[&_button]:px-2 max-sm:[&_button>span:first-child]:text-xs">
            <InvestigateControlsCard
              copy={copy.controls}
              topology={topology}
              assortativity={assortativity}
              strategy={strategy}
              prevalencePct={prevalencePct}
              activeCount={metrics.activeCount}
              totalNodes={metrics.totalNodes}
              seedInput={seedInput}
              onTopologyChange={handleTopologyChange}
              onAssortativityChange={handleAssortativityChange}
              onStrategyChange={handleStrategyChange}
              onPrevalenceChange={handlePrevalenceChange}
              onSeedInputChange={(val) => setSeedInput(val.replace(/\D/g, ''))}
              onSeedCommit={() => commitSeedValue(seedInput)}
              onNewSeed={handleNewSeed}
            />
          </div>

          {/* Column 2 (Center): Interactive 100-Node Network Canvas */}
          <div className="min-w-0 w-full max-w-full order-1 lg:order-2 [&>div]:min-w-0 [&>div]:max-w-full max-sm:[&_.tds-dot-plate]:min-h-[320px] [&_.tds-dot-plate_svg]:w-full [&_.tds-dot-plate_svg]:max-w-full [&_.tds-dot-plate_svg]:h-auto [&_.tds-dot-plate_svg]:block">
            <InvestigateNetworkCanvas
              language={language}
              copy={copy.canvas}
              nodes={network.nodes}
              edges={network.edges}
              activeNodeIds={activeNodeIds}
              localMajorityIds={metrics.localMajorityIds}
              highlightedBinNodeIds={hoveredBinNodeIds}
              strategy={strategy}
              seedFormatted={seedFormatted}
              isXRayMode={isXRayMode}
              isInstructorMode={isInstructorMode}
              isRealityHidden={isRealityHidden}
              onToggleXRay={() => setIsXRayMode((prev) => !prev)}
              onToggleManualNode={handleToggleManualNode}
              onReset={handleReset}
            />
          </div>

          {/* Column 3 (End / Left in RTL): 4 Scientific Metric Cards */}
          <div className="min-w-0 w-full max-w-full order-3 [&>section]:min-w-0 [&>section]:max-w-full [&>section>div]:min-w-0 [&>section>div>div]:min-w-0 [&>section>div>div]:max-w-full [&_.overflow-x-auto]:w-full [&_.overflow-x-auto]:max-w-full [&_.overflow-x-auto]:overflow-x-auto [&_.overflow-x-auto]:justify-start sm:[&_.overflow-x-auto]:justify-center">
            <ScientificMetricsColumn
              language={language}
              copy={copy.metrics}
              metrics={metrics}
              isInstructorMode={isInstructorMode}
              isRealityHidden={isRealityHidden}
            />
          </div>
        </section>

        {/* Tool D (Conditional): Snapshot A vs Current Run (B) Comparison Table */}
        {snapshotA && (
          <div className="min-w-0 w-full max-w-full [&>section]:min-w-0 [&>section]:max-w-full [&_.overflow-x-auto]:w-full [&_.overflow-x-auto]:max-w-full [&_.overflow-x-auto]:overflow-x-auto">
            <SnapshotDiffCard
              copy={copy.snapshot}
              snapshotA={snapshotA}
              currentRun={{
                topology,
                assortativity,
                strategy,
                seed,
                metrics,
              }}
              onClearSnapshot={() => setSnapshotA(null)}
            />
          </div>
        )}

        {/* Tool A: Live Structural Causal Diagnosis Panel */}
        <div className="min-w-0 w-full max-w-full [&>section]:min-w-0 [&>section]:max-w-full [&_div.grid]:min-w-0 [&_div.grid>div]:min-w-0 [&_div.grid>div]:max-w-full [&_.overflow-x-auto]:w-full [&_.overflow-x-auto]:max-w-full [&_.overflow-x-auto]:overflow-x-auto [&_.overflow-x-auto]:justify-start sm:[&_.overflow-x-auto]:justify-center">
          <StructuralDiagnosisCard
            copy={copy.diagnosis}
            metrics={metrics}
            strategy={strategy}
            topology={topology}
            isRealityHidden={isRealityHidden}
          />
        </div>

        {/* Tool C: Side-by-Side Live Distortion Curve + Local Exposure Distribution */}
        <div className="min-w-0 w-full max-w-full [&>section]:min-w-0 [&>section]:max-w-full [&>section>article]:min-w-0 [&>section>article]:max-w-full [&_svg[role='img']]:w-full [&_svg[role='img']]:max-w-full [&_svg[role='img']]:h-auto [&_svg[role='img']]:block">
          <AnalyticsChartsRow
            copy={copy.charts}
            curvePoints={distortionCurve}
            histogramBins={histogramBins}
            currentPrevalencePct={metrics.actualPrevalencePct}
            currentMirPct={metrics.majorityIllusionRatePct}
            isRealityHidden={isRealityHidden}
            onHoverBinNodes={setHoveredBinNodeIds}
          />
        </div>

        {/* Section 04: Academic Grounding, Reproducible Export (Tool E) & Media Bridge */}
        <div className="min-w-0 w-full max-w-full [&>div]:min-w-0 [&>div]:max-w-full [&>div>div]:min-w-0 [&>div>div>section]:min-w-0 [&>div>div>section]:max-w-full [&_div.grid]:min-w-0 [&_div.grid>div]:min-w-0 [&_div.grid>div]:max-w-full [&_.overflow-x-auto]:w-full [&_.overflow-x-auto]:max-w-full [&_.overflow-x-auto]:overflow-x-auto">
          <InvestigateAcademicFooter
            copy={copy.academic}
            seedFormatted={seedFormatted}
            onBuildShareUrl={handleBuildShareUrl}
            onExportCsv={handleExportCsv}
            onNavigateHome={() => navigate('home')}
          />
        </div>
      </div>

      {/* Non-Blocking Interactive Lab Guide Drawer */}
      {isLabGuideOpen && (
        <LabGuideDrawer
          isOpen={isLabGuideOpen}
          language={language}
          onClose={() => setIsLabGuideOpen(false)}
          onApplyGuidePreset={handleApplyGuidePreset}
        />
      )}
    </main>
  );
}