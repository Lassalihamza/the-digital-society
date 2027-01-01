import { useMemo } from 'react';
import { X } from 'lucide-react';
import type { NetworkNode } from '../../data/exp01Network';
import type { ExploreCopy } from '../../i18n/exploreCopy';
import {
  computeExposureSnippetBars,
  computeNodeExposureStats,
} from '../../utils/majorityIllusionMath';
import { AnimatedNumber } from '../common/AnimatedNumber';

interface PovInspectorCardProps {
  copy: ExploreCopy['pov'];
  selectedNode: NetworkNode | null;
  allNodes: readonly NetworkNode[];
  activeNodeIds: ReadonlySet<number>;
  onClose: () => void;
}

export function PovInspectorCard({
  copy,
  selectedNode,
  allNodes,
  activeNodeIds,
  onClose,
}: PovInspectorCardProps) {
  const stats = useMemo(() => {
    if (!selectedNode) return null;
    return computeNodeExposureStats(selectedNode, activeNodeIds);
  }, [selectedNode, activeNodeIds]);

  const radialNeighbors = useMemo(() => {
    if (!selectedNode) return [];
    const count = selectedNode.neighbors.length;
    const radius = count > 10 ? 44 : 40;
    return selectedNode.neighbors.map((neighborId, index) => {
      const angle = (-Math.PI / 2) + (index / Math.max(1, count)) * Math.PI * 2;
      const x = Number((65 + radius * Math.cos(angle)).toFixed(2));
      const y = Number((65 + radius * Math.sin(angle)).toFixed(2));
      return {
        id: neighborId,
        x,
        y,
        isActive: activeNodeIds.has(neighborId),
        r: count > 12 ? 4.5 : count > 8 ? 5.5 : 6.5,
      };
    });
  }, [selectedNode, activeNodeIds]);

  if (!selectedNode || !stats) {
    return (
      <section
        aria-label={copy.title}
        className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)]"
      >
        <p className="text-[13px] text-[var(--color-text-muted)] text-center py-2">
          {copy.emptyPrompt}
        </p>
      </section>
    );
  }

  const isSelectedActive = activeNodeIds.has(selectedNode.id);
  const activeBarCount = computeExposureSnippetBars(
    stats.degree,
    stats.activeNeighbors,
    5,
  );
  const snippetBars = Array.from({ length: 5 }, (_, idx) => idx < activeBarCount);

  return (
    <section
      aria-label={copy.title}
      className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)]"
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-[var(--color-divider)]">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold text-[var(--color-text-primary)]">
            {copy.title}
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
            <span
              dir="ltr"
              className="inline-flex items-center px-2 py-0.5 rounded-[var(--radius-badge)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono tds-tabular-nums text-[11px] font-semibold text-[var(--color-text-primary)]"
            >
              USER #{selectedNode.id}
            </span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-[var(--radius-badge)] text-[11px] font-medium border ${
                isSelectedActive
                  ? 'bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] border-[var(--color-secondary)]/30'
                  : 'bg-[var(--color-bg-paper)] text-[var(--color-text-muted)] border-[var(--color-border)]'
              }`}
            >
              {isSelectedActive ? copy.activeStatusTag : copy.inactiveStatusTag}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeAriaLabel}
          className="h-11 w-11 shrink-0 rounded-[var(--radius-button)] flex items-center justify-center text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          <X size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Sub-panel 1: Immediate Circle (Radial Diagram + 3 Tabular Stats) */}
      <div className="pt-4">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          <div
            dir="ltr"
            className="w-[108px] h-[108px] sm:w-[130px] sm:h-[130px] shrink-0 rounded-[var(--radius-button)] bg-[var(--color-surface-muted)]/60 border border-[var(--color-divider)] flex items-center justify-center"
          >
            <svg
              viewBox="0 0 130 130"
              className="w-full h-full block"
              role="img"
              aria-label={copy.radialAriaLabel(
                selectedNode.id,
                stats.activeNeighbors,
                stats.degree,
              )}
            >
              {/* Neighbor edges */}
              <g stroke="var(--viz-default-edge)" strokeWidth="1.25">
                {radialNeighbors.map((n) => (
                  <line key={n.id} x1="65" y1="65" x2={n.x} y2={n.y} />
                ))}
              </g>

              {/* Neighbor circles */}
              {radialNeighbors.map((n) => (
                <circle
                  key={n.id}
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill={
                    n.isActive
                      ? 'var(--viz-active-node)'
                      : 'var(--viz-inactive-node)'
                  }
                  stroke="var(--color-bg-paper)"
                  strokeWidth="1.25"
                />
              ))}

              {/* Center selected node */}
              <circle
                cx="65"
                cy="65"
                r="13.5"
                fill="none"
                stroke="var(--viz-focused-node)"
                strokeWidth="2"
              />
              <circle
                cx="65"
                cy="65"
                r="10.5"
                fill={
                  isSelectedActive
                    ? 'var(--viz-active-node)'
                    : 'var(--viz-inactive-node)'
                }
                stroke="var(--color-bg-paper)"
                strokeWidth="1.5"
              />
              <text
                x="65"
                y="68"
                textAnchor="middle"
                fill="var(--color-text-inverted)"
                fontSize="7.5"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                #{selectedNode.id}
              </text>
            </svg>
          </div>

          <dl className="flex-1 space-y-2.5 min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[12px] text-[var(--color-text-secondary)]">
                {copy.stats.connections}
              </dt>
              <dd
                dir="ltr"
                className="tds-font-mono tds-tabular-nums text-[16px] font-semibold text-[var(--color-text-primary)]"
              >
                {allNodes[selectedNode.id] ? stats.degree : 0}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-[12px] text-[var(--color-text-secondary)]">
                {copy.stats.active}
              </dt>
              <dd
                dir="ltr"
                className="tds-font-mono tds-tabular-nums text-[16px] font-semibold text-[var(--color-text-primary)]"
              >
                {stats.activeNeighbors}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2 pt-1.5 border-t border-[var(--color-divider)]">
              <dt className="text-[12px] font-medium text-[var(--color-text-primary)]">
                {copy.stats.localExposure}
              </dt>
              <dd
                dir="ltr"
                className={`tds-font-mono tds-tabular-nums text-[18px] font-semibold ${
                  stats.hasLocalMajority
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-text-primary)]'
                }`}
              >
                <AnimatedNumber value={stats.pct} suffix="%" />
              </dd>
            </div>
          </dl>
        </div>

        <p className="text-[13px] leading-[1.6] text-[var(--color-text-secondary)] mt-3.5">
          {copy.interpretation(
            stats.degree,
            stats.activeNeighbors,
            stats.pct,
            stats.hasLocalMajority,
          )}
        </p>
      </div>

      {/* Sub-panel 2: Exposure Snapshot (5 Abstract Editorial Exposure Cards) */}
      <div className="pt-4 mt-4 border-t border-[var(--color-divider)]">
        <h3 className="text-[13px] font-semibold text-[var(--color-text-primary)] mb-2.5">
          {copy.snapshotTitle}
        </h3>

        <div className="space-y-2">
          {snippetBars.map((isTinted, idx) => (
            <div
              key={idx}
              className={`rounded-[var(--radius-button)] px-3 py-2 text-[12px] leading-[1.45] flex items-center gap-2.5 border-s-[3px] transition-colors ${
                isTinted
                  ? 'bg-[var(--color-error-banner-bg)] border-s-[var(--viz-active-node)] text-[var(--color-text-primary)]'
                  : 'bg-[var(--color-surface-muted)] border-s-[var(--viz-inactive-node)] text-[var(--color-text-secondary)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isTinted ? 'bg-[var(--viz-active-node)]' : 'bg-[var(--viz-inactive-node)]'
                }`}
              />
              <span className="min-w-0">
                {isTinted ? copy.activeExposureCard : copy.neutralExposureCard}
              </span>
            </div>
          ))}
        </div>

        <p className="text-[12px] leading-[1.5] text-[var(--color-text-muted)] mt-3">
          {copy.snapshotDisclaimer}
        </p>
      </div>
    </section>
  );
}
