import type {
  ActivationStrategy,
  AssortativityMode,
  NetworkTopology,
} from '../../data/exp01Network';
import type { InvestigateCopy } from '../../i18n/investigateCopy';

interface InvestigateControlsCardProps {
  copy: InvestigateCopy['controls'];
  topology: NetworkTopology;
  assortativity: AssortativityMode;
  strategy: ActivationStrategy;
  prevalencePct: number;
  activeCount: number;
  totalNodes: number;
  seedInput: string;
  onTopologyChange: (topology: NetworkTopology) => void;
  onAssortativityChange: (mode: AssortativityMode) => void;
  onStrategyChange: (strategy: ActivationStrategy) => void;
  onPrevalenceChange: (pct: number) => void;
  onSeedInputChange: (val: string) => void;
  onSeedCommit: () => void;
  onNewSeed: () => void;
}

export function InvestigateControlsCard({
  copy,
  topology,
  assortativity,
  strategy,
  prevalencePct,
  activeCount,
  totalNodes,
  seedInput,
  onTopologyChange,
  onAssortativityChange,
  onStrategyChange,
  onPrevalenceChange,
  onSeedInputChange,
  onSeedCommit,
  onNewSeed,
}: InvestigateControlsCardProps) {
  const sliderValue = Math.min(35, Math.max(5, prevalencePct));

  const strategyItems: Array<{
    id: ActivationStrategy;
    main: string;
    sub: string;
  }> = [
    { id: 'hubs', ...copy.strategies.hubs },
    { id: 'random', ...copy.strategies.random },
    { id: 'peripheral', ...copy.strategies.peripheral },
    { id: 'manual', ...copy.strategies.manual },
  ];

  const assortOptions: Array<{
    id: AssortativityMode;
    main: string;
    sub: string;
  }> = [
    { id: 'disassortative', ...copy.assortativityOptions.disassortative },
    { id: 'default', ...copy.assortativityOptions.default },
    { id: 'assortative', ...copy.assortativityOptions.assortative },
  ];

  return (
    <section
      aria-label={copy.heading}
      className="h-full rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4"
    >
      <div className="space-y-4">
        <h3 className="text-[16px] font-semibold text-[var(--color-text-primary)] pb-2.5 border-b border-[var(--color-divider)]">
          {copy.heading}
        </h3>

        {/* 1. Network Structure (Clean 2-line Segmented Toggle) */}
        <div className="space-y-2">
          <div className="text-[13px] font-medium text-[var(--color-text-secondary)]">
            {copy.topologyLabel}
          </div>
          <div
            role="group"
            aria-label={copy.topologyLabel}
            className="grid grid-cols-2 gap-1 p-1 rounded-[var(--radius-button)] bg-[var(--color-surface-muted)]"
          >
            <button
              type="button"
              aria-pressed={topology === 'erdos-renyi'}
              onClick={() => onTopologyChange('erdos-renyi')}
              className={`min-h-[46px] px-2 py-1.5 rounded-[var(--radius-button)] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                topology === 'erdos-renyi'
                  ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)]'
                  : 'bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]/70'
              }`}
            >
              <span className="text-[12px] font-semibold leading-[1.2]">
                {copy.topologies.erdosRenyi.main}
              </span>
              <span
                dir="ltr"
                className={`tds-font-mono text-[10.5px] leading-[1.15] ${
                  topology === 'erdos-renyi'
                    ? 'text-[var(--color-text-inverted)]/85'
                    : 'text-[var(--color-text-muted)]'
                }`}
              >
                {copy.topologies.erdosRenyi.sub}
              </span>
            </button>

            <button
              type="button"
              aria-pressed={topology === 'scale-free'}
              onClick={() => onTopologyChange('scale-free')}
              className={`min-h-[46px] px-2 py-1.5 rounded-[var(--radius-button)] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                topology === 'scale-free'
                  ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)]'
                  : 'bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]/70'
              }`}
            >
              <span className="text-[12px] font-semibold leading-[1.2]">
                {copy.topologies.scaleFree.main}
              </span>
              <span
                dir="ltr"
                className={`tds-font-mono text-[10.5px] leading-[1.15] ${
                  topology === 'scale-free'
                    ? 'text-[var(--color-text-inverted)]/85'
                    : 'text-[var(--color-text-muted)]'
                }`}
              >
                {copy.topologies.scaleFree.sub}
              </span>
            </button>
          </div>
        </div>

        {/* 2. Degree-Preserving Assortativity Control (Tool B) */}
        <div className="space-y-1.5 pt-2 border-t border-[var(--color-divider)]">
          <div className="text-[12px] font-medium text-[var(--color-text-secondary)]">
            {copy.assortativityLabel.includes('(Assortativity Rewiring)') ? (
              <>
                {copy.assortativityLabel
                  .replace('(Assortativity Rewiring)', '')
                  .trimEnd()}{' '}
                <bdi dir="ltr" className="inline-block">
                  (Assortativity Rewiring)
                </bdi>
              </>
            ) : (
              copy.assortativityLabel
            )}
          </div>
          <div
            role="group"
            aria-label={copy.assortativityLabel}
            className="grid grid-cols-3 gap-1 p-1 rounded-[var(--radius-button)] bg-[var(--color-surface-muted)]"
          >
            {assortOptions.map((opt) => {
              const isSelected = assortativity === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onAssortativityChange(opt.id)}
                  className={`min-w-0 min-h-[44px] px-1.5 py-1 rounded-[var(--radius-button)] flex flex-col items-center justify-center gap-0.5 text-center transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--color-secondary)] text-[var(--color-text-inverted)]'
                      : 'bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-surface)]/70'
                  }`}
                >
                  <span className="text-[11.5px] sm:text-[12px] font-semibold leading-[1.2] break-words max-w-full">
                    {opt.main}
                  </span>
                  <span
                    dir="ltr"
                    className={`tds-font-mono text-[10px] leading-[1.15] truncate max-w-full ${
                      isSelected
                        ? 'text-[var(--color-text-inverted)]/85'
                        : 'text-[var(--color-text-muted)]'
                    }`}
                  >
                    {opt.sub}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] leading-[1.45] text-[var(--color-text-muted)]">
            {copy.assortativityCaption}
          </p>
        </div>

        {/* 3. Activation Strategy (Clean 2-line 2x2 Grid) */}
        <div className="space-y-2 pt-2 border-t border-[var(--color-divider)]">
          <div className="text-[13px] font-medium text-[var(--color-text-secondary)]">
            {copy.strategyLabel}
          </div>
          <div
            role="group"
            aria-label={copy.strategyLabel}
            className="grid grid-cols-2 gap-2"
          >
            {strategyItems.map((item) => {
              const isActive = strategy === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onStrategyChange(item.id)}
                  className={`min-h-[46px] px-2 py-1.5 rounded-[var(--radius-button)] border flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)] border-[var(--color-primary)]'
                      : 'bg-[var(--color-surface)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]'
                  }`}
                >
                  <span className="text-[12px] font-semibold leading-[1.2]">
                    {item.main}
                  </span>
                  <span
                    dir="ltr"
                    className={`tds-font-mono text-[10.5px] leading-[1.15] ${
                      isActive
                        ? 'text-[var(--color-text-inverted)]/85'
                        : 'text-[var(--color-text-muted)]'
                    }`}
                  >
                    {item.sub}
                  </span>
                </button>
              );
            })}
          </div>
          {strategy === 'manual' && (
            <p className="text-[12px] leading-[1.5] text-[var(--color-primary)] pt-0.5">
              {copy.manualHint}
            </p>
          )}
        </div>

        {/* 4. Actual Prevalence Slider (5% to 35%) */}
        <div className="space-y-2 pt-2 border-t border-[var(--color-divider)]">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="investigate-prevalence-slider"
              className="text-[13px] font-medium text-[var(--color-text-secondary)]"
            >
              {copy.prevalenceLabel}
            </label>
            <span
              dir="ltr"
              className="tds-font-mono tds-tabular-nums text-[12px] text-[var(--color-text-muted)]"
            >
              {copy.prevalenceCount(activeCount, totalNodes)}
            </span>
          </div>

          <div dir="ltr" className="flex items-center gap-2.5">
            <span className="tds-font-mono tds-tabular-nums text-[12px] text-[var(--color-text-muted)] shrink-0">
              5%
            </span>
            <input
              id="investigate-prevalence-slider"
              type="range"
              min={5}
              max={35}
              step={1}
              value={sliderValue}
              aria-label={copy.prevalenceAriaLabel}
              onChange={(e) => onPrevalenceChange(Number(e.target.value))}
              className="tds-range-slider flex-1"
            />
            <span className="tds-font-mono tds-tabular-nums text-[12px] text-[var(--color-text-muted)] shrink-0">
              35%
            </span>
          </div>

          <div className="rounded-[var(--radius-button)] bg-[var(--color-error-banner-bg)] border border-[var(--color-error-banner-border)] py-1.5 px-3 text-center">
            <span
              dir="ltr"
              className="tds-font-mono tds-tabular-nums text-[18px] font-semibold text-[var(--color-primary)]"
            >
              {activeCount}%
            </span>
          </div>
        </div>
      </div>

      {/* 5. Random Seed (0000 - 9999) + New Seed Button */}
      <div className="space-y-2 pt-3 border-t border-[var(--color-divider)]">
        <label
          htmlFor="investigate-seed-input"
          className="block text-[13px] font-medium text-[var(--color-text-secondary)]"
        >
          {copy.seedLabel}
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <input
            id="investigate-seed-input"
            type="text"
            inputMode="numeric"
            maxLength={4}
            dir="ltr"
            value={seedInput}
            aria-label={copy.seedAriaLabel}
            onChange={(e) => onSeedInputChange(e.target.value)}
            onBlur={onSeedCommit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSeedCommit();
              }
            }}
            className="w-24 min-h-[42px] px-3 py-1.5 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-bg-paper)] tds-font-mono tds-tabular-nums text-[14px] text-[var(--color-text-primary)]"
          />
          <button
            type="button"
            onClick={onNewSeed}
            className="flex-1 min-w-[120px] min-h-[42px] px-3 py-1.5 rounded-[var(--radius-button)] border border-[var(--color-secondary)] bg-[var(--color-surface)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            {copy.newSeedBtn}
          </button>
        </div>
      </div>
    </section>
  );
}
