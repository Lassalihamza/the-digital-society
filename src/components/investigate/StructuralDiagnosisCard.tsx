import { useState } from 'react';
import { Activity, ChevronDown, ChevronUp } from 'lucide-react';
import type {
  ActivationStrategy,
  NetworkTopology,
} from '../../data/exp01Network';
import type { InvestigateCopy } from '../../i18n/investigateCopy';
import type { InvestigateScientificMetrics } from '../../utils/majorityIllusionMath';
import { MathFormula, type FormulaId } from '../common/MathFormula';

interface StructuralDiagnosisCardProps {
  copy: InvestigateCopy['diagnosis'];
  metrics: InvestigateScientificMetrics;
  strategy: ActivationStrategy;
  topology: NetworkTopology;
  isRealityHidden: boolean;
}

export function StructuralDiagnosisCard({
  copy,
  metrics,
  strategy,
  topology,
  isRealityHidden,
}: StructuralDiagnosisCardProps) {
  const [showMath, setShowMath] = useState(false);

  const rhoSigned = `${metrics.degreeActivityCorrelation >= 0 ? '+' : ''}${metrics.degreeActivityCorrelation.toFixed(2)}`;
  const cvkValue = metrics.degreeHeterogeneity.toFixed(2);
  const rSigned = `${metrics.degreeAssortativity >= 0 ? '+' : ''}${metrics.degreeAssortativity.toFixed(2)}`;

  const drivers: Array<{
    id: FormulaId;
    label: string;
    sub: string;
    value: string;
    highlight: boolean;
  }> = [
    {
      id: 'rho',
      label: copy.drivers.rhoLabel,
      sub: copy.drivers.rhoSub,
      value: isRealityHidden ? '??' : rhoSigned,
      highlight: !isRealityHidden && metrics.degreeActivityCorrelation >= 0.35,
    },
    {
      id: 'cvk',
      label: copy.drivers.cvkLabel,
      sub: copy.drivers.cvkSub,
      value: cvkValue,
      highlight: metrics.degreeHeterogeneity >= 0.65,
    },
    {
      id: 'assortativity',
      label: copy.drivers.rLabel,
      sub: copy.drivers.rSub,
      value: rSigned,
      highlight: metrics.degreeAssortativity <= -0.25,
    },
  ];

  const verdict = isRealityHidden
    ? '—'
    : copy.buildVerdict({ metrics, strategy, topology });

  return (
    <section
      aria-label={copy.heading}
      className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)] space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--color-divider)]">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
            <Activity
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-[var(--color-primary)] shrink-0"
            />
            <h3 className="text-[16px] font-semibold">{copy.heading}</h3>
          </div>
          <p className="text-[12px] text-[var(--color-text-muted)]">
            {copy.subtitle}
          </p>
        </div>

        <button
          type="button"
          aria-expanded={showMath}
          onClick={() => setShowMath((prev) => !prev)}
          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[12px] font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-secondary-soft)] transition-colors cursor-pointer"
        >
          <span dir="ltr" className="tds-font-mono">
            f(x)
          </span>
          {showMath ? (
            <ChevronUp size={14} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* 3 Structural Driver Stat Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {drivers.map((d) => (
          <div
            key={d.id}
            className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] px-4 py-3 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[var(--color-text-primary)] leading-[1.35]">
                {d.label}
              </div>
              <div
                dir="ltr"
                className="tds-font-mono text-[11px] text-[var(--color-text-muted)] text-start mt-0.5 truncate"
              >
                {d.sub}
              </div>
            </div>
            <div
              dir="ltr"
              className={`tds-font-mono tds-tabular-nums text-[20px] font-semibold shrink-0 ${
                d.highlight
                  ? 'text-[var(--color-primary)]'
                  : 'text-[var(--color-text-primary)]'
              }`}
            >
              {d.value}
            </div>
          </div>
        ))}
      </div>

      {showMath && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {drivers.map((d) => (
            <div
              key={d.id}
              dir="ltr"
              className="rounded-[var(--radius-button)] bg-[var(--color-bg-paper)] border border-[var(--color-divider)] px-3 py-2 flex items-center justify-center overflow-x-auto"
            >
              <MathFormula id={d.id} size="sm" />
            </div>
          ))}
        </div>
      )}

      {/* Rule-Based Causal Verdict */}
      {!isRealityHidden && (
        <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border-s-2 border-[var(--color-primary)] px-4 py-3 text-[13.5px] leading-[1.65] text-[var(--color-text-primary)]">
          {verdict}
        </div>
      )}
    </section>
  );
}
