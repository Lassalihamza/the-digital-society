import { GitCompareArrows, X } from 'lucide-react';
import type {
  ActivationStrategy,
  AssortativityMode,
  NetworkTopology,
} from '../../data/exp01Network';
import type { InvestigateCopy } from '../../i18n/investigateCopy';
import type { InvestigateScientificMetrics } from '../../utils/majorityIllusionMath';
import { formatSeed4 } from '../../utils/majorityIllusionMath';

export interface LabSnapshot {
  topology: NetworkTopology;
  assortativity: AssortativityMode;
  strategy: ActivationStrategy;
  seed: number;
  metrics: InvestigateScientificMetrics;
}

interface SnapshotDiffCardProps {
  copy: InvestigateCopy['snapshot'];
  snapshotA: LabSnapshot;
  currentRun: LabSnapshot;
  onClearSnapshot: () => void;
}

function formatSignedDelta(
  delta: number,
  decimals: number,
  unit: string = '',
): string {
  const fixed = Number(delta.toFixed(decimals));
  if (fixed === 0) {
    return `0.${'0'.repeat(decimals)}${unit}`.replace(/\.$/, '');
  }
  const sign = fixed > 0 ? '+' : '';
  return `${sign}${fixed.toFixed(decimals)}${unit}`;
}

export function SnapshotDiffCard({
  copy,
  snapshotA,
  currentRun,
  onClearSnapshot,
}: SnapshotDiffCardProps) {
  const formatConfig = (snap: LabSnapshot) =>
    `${copy.topologyName(snap.topology)} · ${copy.assortativityName(snap.assortativity)} · ${copy.strategyName(snap.strategy)} · SEED-${formatSeed4(snap.seed)}`;

  const deltaPrev =
    currentRun.metrics.actualPrevalencePct -
    snapshotA.metrics.actualPrevalencePct;
  const deltaMir =
    currentRun.metrics.majorityIllusionRatePct -
    snapshotA.metrics.majorityIllusionRatePct;
  const deltaLeb =
    currentRun.metrics.localExposureBiasPct -
    snapshotA.metrics.localExposureBiasPct;
  const deltaRho =
    currentRun.metrics.degreeActivityCorrelation -
    snapshotA.metrics.degreeActivityCorrelation;
  const deltaAssort =
    currentRun.metrics.degreeAssortativity -
    snapshotA.metrics.degreeAssortativity;

  const numericRows = [
    {
      label: copy.rows.prevalence,
      a: `${snapshotA.metrics.actualPrevalencePct.toFixed(1)}%`,
      b: `${currentRun.metrics.actualPrevalencePct.toFixed(1)}%`,
      delta: formatSignedDelta(deltaPrev, 1, ' pp'),
      deltaNum: deltaPrev,
    },
    {
      label: copy.rows.mir,
      a: `${snapshotA.metrics.majorityIllusionRatePct.toFixed(1)}%`,
      b: `${currentRun.metrics.majorityIllusionRatePct.toFixed(1)}%`,
      delta: formatSignedDelta(deltaMir, 1, ' pp'),
      deltaNum: deltaMir,
    },
    {
      label: copy.rows.leb,
      a: snapshotA.metrics.signedLocalExposureBias,
      b: currentRun.metrics.signedLocalExposureBias,
      delta: formatSignedDelta(deltaLeb, 1, ' pp'),
      deltaNum: deltaLeb,
    },
    {
      label: copy.rows.rho,
      a: `${snapshotA.metrics.degreeActivityCorrelation >= 0 ? '+' : ''}${snapshotA.metrics.degreeActivityCorrelation.toFixed(2)}`,
      b: `${currentRun.metrics.degreeActivityCorrelation >= 0 ? '+' : ''}${currentRun.metrics.degreeActivityCorrelation.toFixed(2)}`,
      delta: formatSignedDelta(deltaRho, 2),
      deltaNum: deltaRho,
    },
    {
      label: copy.rows.assortativity,
      a: `${snapshotA.metrics.degreeAssortativity >= 0 ? '+' : ''}${snapshotA.metrics.degreeAssortativity.toFixed(2)}`,
      b: `${currentRun.metrics.degreeAssortativity >= 0 ? '+' : ''}${currentRun.metrics.degreeAssortativity.toFixed(2)}`,
      delta: formatSignedDelta(deltaAssort, 2),
      deltaNum: deltaAssort,
    },
  ];

  return (
    <section
      aria-label={copy.title}
      className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)] space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--color-divider)]">
        <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
          <GitCompareArrows
            size={18}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-[var(--color-primary)] shrink-0"
          />
          <h3 className="text-[16px] font-semibold">{copy.title}</h3>
        </div>

        <button
          type="button"
          onClick={onClearSnapshot}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-[var(--radius-button)] bg-[var(--color-primary-soft)] text-[var(--color-error)] border border-[var(--color-primary-line)] hover:bg-[var(--color-primary-line)] text-[12px] font-medium transition-colors cursor-pointer"
        >
          <span>{copy.clearBtn}</span>
          <X size={14} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="w-full max-w-full overflow-x-auto">
        <table className="w-full min-w-[520px] text-[13px] border-collapse">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-[var(--color-text-muted)] text-[12px]">
              <th className="py-2 px-3 text-start font-medium">
                {copy.colMetric}
              </th>
              <th dir="ltr" className="py-2 px-3 text-center font-medium tds-font-mono">
                {copy.colA}
              </th>
              <th dir="ltr" className="py-2 px-3 text-center font-medium tds-font-mono">
                {copy.colB}
              </th>
              <th dir="ltr" className="py-2 px-3 text-center font-medium tds-font-mono">
                {copy.colDelta}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--color-divider)] bg-[var(--color-surface-muted)]/60">
              <td className="py-2.5 px-3 font-medium text-[var(--color-text-secondary)]">
                {copy.rows.config}
              </td>
              <td
                dir="ltr"
                className="py-2.5 px-3 text-center tds-font-mono text-[11.5px] text-[var(--color-text-primary)]"
              >
                {formatConfig(snapshotA)}
              </td>
              <td
                dir="ltr"
                className="py-2.5 px-3 text-center tds-font-mono text-[11.5px] text-[var(--color-text-primary)]"
              >
                {formatConfig(currentRun)}
              </td>
              <td
                dir="ltr"
                className="py-2.5 px-3 text-center tds-font-mono text-[12px] text-[var(--color-text-muted)]"
              >
                —
              </td>
            </tr>

            {numericRows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-[var(--color-divider)] last:border-b-0"
              >
                <td className="py-2.5 px-3 font-medium text-[var(--color-text-primary)]">
                  {row.label}
                </td>
                <td
                  dir="ltr"
                  className="py-2.5 px-3 text-center tds-font-mono tds-tabular-nums text-[var(--color-text-secondary)]"
                >
                  {row.a}
                </td>
                <td
                  dir="ltr"
                  className="py-2.5 px-3 text-center tds-font-mono tds-tabular-nums font-semibold text-[var(--color-text-primary)]"
                >
                  {row.b}
                </td>
                <td
                  dir="ltr"
                  className={`py-2.5 px-3 text-center tds-font-mono tds-tabular-nums font-semibold ${
                    Math.abs(row.deltaNum) < 0.005
                      ? 'text-[var(--color-text-muted)]'
                      : row.deltaNum > 0
                        ? 'text-[var(--color-primary)]'
                        : 'text-[var(--color-secondary)]'
                  }`}
                >
                  {row.delta}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
