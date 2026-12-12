import { useEffect, useMemo, useRef, useState } from 'react';
import { Info, RotateCcw, ScanEye } from 'lucide-react';
import type {
  ActivationStrategy,
  NetworkEdge,
  NetworkNode,
} from '../../data/exp01Network';
import type { InvestigateCopy } from '../../i18n/investigateCopy';
import type { Language } from '../../types/platform';
import {
  computeNodeExposureStats,
  computeNodeRadius,
} from '../../utils/majorityIllusionMath';
import { ObservationPlateOverlay } from '../common/ObservationPlateOverlay';

interface InvestigateNetworkCanvasProps {
  language: Language;
  copy: InvestigateCopy['canvas'];
  nodes: readonly NetworkNode[];
  edges: readonly NetworkEdge[];
  activeNodeIds: ReadonlySet<number>;
  localMajorityIds: ReadonlySet<number>;
  highlightedBinNodeIds: ReadonlySet<number> | null;
  strategy: ActivationStrategy;
  seedFormatted: string;
  isXRayMode: boolean;
  isInstructorMode: boolean;
  isRealityHidden: boolean;
  onToggleXRay: () => void;
  onToggleManualNode: (nodeId: number) => void;
  onReset: () => void;
}

const SVG_WIDTH = 560;
const SVG_HEIGHT = 440;
const PAD_X = 38;
const PAD_Y = 38;

function toCanvasX(normX: number): number {
  return Number((PAD_X + normX * (SVG_WIDTH - PAD_X * 2)).toFixed(2));
}

function toCanvasY(normY: number): number {
  return Number((PAD_Y + normY * (SVG_HEIGHT - PAD_Y * 2)).toFixed(2));
}

export function InvestigateNetworkCanvas({
  language,
  copy,
  nodes,
  edges,
  activeNodeIds,
  localMajorityIds,
  highlightedBinNodeIds,
  strategy,
  seedFormatted,
  isXRayMode,
  isInstructorMode,
  isRealityHidden,
  onToggleXRay,
  onToggleManualNode,
  onReset,
}: InvestigateNetworkCanvasProps) {
  const [hoveredNodeId, setHoveredNodeId] = useState<number | null>(null);
  const [rippleState, setRippleState] = useState<{
    key: number;
    nodeIds: Set<number>;
  } | null>(null);
  const prevActiveRef = useRef<Set<number> | null>(null);

  useEffect(() => {
    const prev = prevActiveRef.current;
    prevActiveRef.current = new Set(activeNodeIds);
    if (!prev || isRealityHidden) {
      if (isRealityHidden) setRippleState(null);
      return;
    }

    const newlyActivated = new Set<number>();
    for (const id of activeNodeIds) {
      if (!prev.has(id)) {
        newlyActivated.add(id);
      }
    }
    if (newlyActivated.size === 0) return;

    const key = Date.now() + Math.random();
    setRippleState({ key, nodeIds: newlyActivated });
    const timer = window.setTimeout(() => {
      setRippleState((curr) => (curr?.key === key ? null : curr));
    }, 600);
    return () => window.clearTimeout(timer);
  }, [activeNodeIds, isRealityHidden]);

  const canvasNodes = useMemo(
    () =>
      nodes.map((node) => ({
        ...node,
        cx: toCanvasX(node.x),
        cy: toCanvasY(node.y),
        r: computeNodeRadius(node.degree),
      })),
    [nodes],
  );

  const hoveredNode =
    hoveredNodeId !== null ? canvasNodes[hoveredNodeId] ?? null : null;

  const activeCount = activeNodeIds.size;
  const inactiveCount = nodes.length - activeCount;

  const defaultEdgeWidth = isInstructorMode ? 1.5 : 1;
  const highlightedEdgeWidth = isInstructorMode ? 2.25 : 1.75;
  const majorityRingWidth = isInstructorMode ? 3 : 2;
  const nodeStrokeWidth = isInstructorMode ? 2 : 1.5;

  const hasBinHighlight =
    highlightedBinNodeIds !== null && highlightedBinNodeIds.size > 0;

  return (
    <div className="h-full flex flex-col rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)] overflow-hidden">
      {/* Top Card Bar: Seed Metadata + X-Ray 4px Toggle + Reset */}
      <div className="px-4 sm:px-5 py-2.5 border-b border-[var(--color-divider)] flex flex-wrap items-center justify-between gap-2.5">
        <span
          dir="ltr"
          className="tds-font-mono tds-tabular-nums text-[12px] font-medium text-[var(--color-text-muted)]"
        >
          N = {nodes.length} · Undirected · SEED-{seedFormatted}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={isXRayMode}
            aria-label={copy.xrayBtnAriaLabel}
            onClick={onToggleXRay}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-[var(--radius-button)] text-[12px] font-medium border transition-colors cursor-pointer ${
              isXRayMode
                ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)] border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]'
            }`}
          >
            <ScanEye size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.xrayBtnLabel}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-[var(--radius-button)] text-[12px] font-medium text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
          >
            <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.resetBtn}</span>
          </button>
        </div>
      </div>

      {/* Contextual Notice Banner (ONLY shown when Reality Hidden OR Manual strategy is active) */}
      {(isRealityHidden || strategy === 'manual') && (
        <div className="px-4 sm:px-5 pt-3">
          <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] px-3.5 py-2 flex items-center gap-2 text-[12px] font-medium text-[var(--color-text-primary)]">
            <Info
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-[var(--color-primary)] shrink-0"
            />
            <span>
              {isRealityHidden ? copy.hiddenBanner : copy.manualCanvasHint}
            </span>
          </div>
        </div>
      )}

      {/* Interactive 100-Node SVG Canvas */}
      <div className="px-4 sm:px-5 pt-3 flex-1 flex flex-col">
        <div
          dir="ltr"
          className={`relative tds-dot-plate flex-1 rounded-[var(--radius-card)] border border-[var(--color-border)] overflow-hidden pb-4 flex items-center justify-center ${
            isInstructorMode
              ? 'min-h-[360px] lg:min-h-[540px]'
              : 'min-h-[340px] lg:min-h-[500px]'
          }`}
        >
          <ObservationPlateOverlay plateLabel="FIG. 03 · STRUCTURAL LAB PLATE" />

          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            width="100%"
            height="auto"
            className="relative z-0 w-full h-auto block"
            role="group"
            aria-label={copy.svgAriaLabel}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Network Edges */}
            <g fill="none" strokeLinecap="round">
              {edges.map((edge) => {
                const a = canvasNodes[edge.source];
                const b = canvasNodes[edge.target];
                const touchesMajority =
                  localMajorityIds.has(edge.source) ||
                  localMajorityIds.has(edge.target);
                const touchesHovered =
                  hoveredNodeId !== null &&
                  (edge.source === hoveredNodeId || edge.target === hoveredNodeId);
                const touchesBin =
                  hasBinHighlight &&
                  (highlightedBinNodeIds.has(edge.source) ||
                    highlightedBinNodeIds.has(edge.target));

                const isFaded =
                  !isRealityHidden &&
                  ((isXRayMode && !touchesMajority) ||
                    (hasBinHighlight && !touchesBin));

                return (
                  <line
                    key={edge.id}
                    x1={a.cx}
                    y1={a.cy}
                    x2={b.cx}
                    y2={b.cy}
                    stroke={
                      touchesHovered && !isRealityHidden
                        ? 'var(--viz-highlighted-edge)'
                        : 'var(--viz-default-edge)'
                    }
                    strokeWidth={
                      touchesHovered && !isRealityHidden
                        ? highlightedEdgeWidth
                        : defaultEdgeWidth
                    }
                    strokeOpacity={isFaded ? 0.16 : touchesHovered ? 1 : 0.7}
                    className="transition-[stroke,stroke-width,stroke-opacity] duration-200 ease-out motion-reduce:transition-none"
                  />
                );
              })}
            </g>

            {/* 100 Nodes */}
            <g>
              {canvasNodes.map((node) => {
                const isActive = !isRealityHidden && activeNodeIds.has(node.id);
                const hasMajority =
                  !isRealityHidden && localMajorityIds.has(node.id);
                const isHovered = hoveredNodeId === node.id;
                const inHighlightedBin =
                  hasBinHighlight && highlightedBinNodeIds.has(node.id);
                const isFaded =
                  !isRealityHidden &&
                  ((isXRayMode && !hasMajority) ||
                    (hasBinHighlight && !inHighlightedBin));
                const stats = computeNodeExposureStats(node, activeNodeIds);
                const localPctText = isRealityHidden ? '??%' : `${stats.pct}%`;
                const isInteractive = strategy === 'manual' && !isRealityHidden;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.cx} ${node.cy})`}
                    role={isInteractive ? 'button' : undefined}
                    tabIndex={0}
                    aria-label={copy.nodeAriaLabel({
                      id: node.id,
                      degree: node.degree,
                      isActive,
                      localPctText,
                      isHidden: isRealityHidden,
                    })}
                    aria-pressed={isInteractive ? isActive : undefined}
                    opacity={isFaded ? 0.16 : 1}
                    onClick={() => {
                      if (isInteractive) {
                        onToggleManualNode(node.id);
                      }
                    }}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() =>
                      setHoveredNodeId((prev) => (prev === node.id ? null : prev))
                    }
                    onFocus={() => setHoveredNodeId(node.id)}
                    onBlur={() =>
                      setHoveredNodeId((prev) => (prev === node.id ? null : prev))
                    }
                    onKeyDown={(event) => {
                      if (
                        isInteractive &&
                        (event.key === 'Enter' || event.key === ' ')
                      ) {
                        event.preventDefault();
                        onToggleManualNode(node.id);
                      }
                    }}
                    className={`outline-none focus-visible:outline-3 focus-visible:outline-[var(--color-focus)] transition-opacity duration-200 motion-reduce:transition-none ${
                      isInteractive ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    {/* Generous Transparent Hit Area */}
                    <circle
                      cx="0"
                      cy="0"
                      r={Math.max(13, node.r + 4)}
                      fill="transparent"
                    />

                    {/* Instructor Mode Active Hub Double-Ring Marker */}
                    {isInstructorMode && isActive && node.degree >= 10 && (
                      <circle
                        cx="0"
                        cy="0"
                        r={node.r + 5.5}
                        fill="none"
                        stroke="var(--viz-active-node)"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                    )}

                    {/* Activation Ripple Ring (disabled when reality hidden in Instructor Mode) */}
                    {!isRealityHidden &&
                      rippleState &&
                      rippleState.nodeIds.has(node.id) && (
                        <circle
                          key={`ripple-${rippleState.key}-${node.id}`}
                          cx="0"
                          cy="0"
                          r={node.r}
                          fill="none"
                          stroke="var(--viz-active-node)"
                          strokeWidth="1.5"
                          vectorEffect="non-scaling-stroke"
                          pointerEvents="none"
                          className="tds-activation-ripple"
                        />
                      )}

                    {/* Local Majority Outer Ring (>50% active neighbors) */}
                    {hasMajority && (
                      <circle
                        cx="0"
                        cy="0"
                        r={node.r + 3.2}
                        fill="none"
                        stroke="var(--viz-local-majority-ring)"
                        strokeWidth={majorityRingWidth}
                        className="tds-majority-ring-enter"
                      />
                    )}

                    {/* Histogram Bin Highlight Ring */}
                    {inHighlightedBin && !isRealityHidden && (
                      <circle
                        cx="0"
                        cy="0"
                        r={node.r + (hasMajority ? 6 : 3.2)}
                        fill="none"
                        stroke="var(--color-info)"
                        strokeWidth="2"
                      />
                    )}

                    {/* Hover Ring */}
                    {isHovered && (
                      <circle
                        cx="0"
                        cy="0"
                        r={node.r + (hasMajority ? 6 : 3.2)}
                        fill="none"
                        stroke="var(--viz-focused-node)"
                        strokeWidth="2"
                      />
                    )}

                    {/* Primary Node Fill */}
                    <circle
                      cx="0"
                      cy="0"
                      r={node.r}
                      fill={
                        isActive
                          ? 'var(--viz-active-node)'
                          : 'var(--viz-inactive-node)'
                      }
                      stroke="var(--color-bg-paper)"
                      strokeWidth={nodeStrokeWidth}
                    />
                  </g>
                );
              })}
            </g>

            {/* Hover / Focus Scientific Node Tooltip (dir="ltr") */}
            {hoveredNode && (() => {
              const stats = computeNodeExposureStats(hoveredNode, activeNodeIds);
              const localPctText = isRealityHidden ? '??%' : `${stats.pct}%`;
              const text = copy.nodeTooltip(
                hoveredNode.id,
                hoveredNode.degree,
                localPctText,
              );
              const boxWidth = 210;
              const tx = Math.min(
                SVG_WIDTH - boxWidth - 8,
                Math.max(8, hoveredNode.cx - boxWidth / 2),
              );
              const placeBelow = hoveredNode.cy < 54;
              const ty = placeBelow
                ? Math.min(SVG_HEIGHT - 36, hoveredNode.cy + hoveredNode.r + 10)
                : Math.max(6, hoveredNode.cy - hoveredNode.r - 34);
              const alignClass =
                hoveredNode.cx < 110
                  ? 'justify-start'
                  : hoveredNode.cx > SVG_WIDTH - 110
                    ? 'justify-end'
                    : 'justify-center';

              return (
                <foreignObject
                  x={tx}
                  y={ty}
                  width={boxWidth}
                  height={34}
                  pointerEvents="none"
                >
                  <div className={`w-full flex pointer-events-none ${alignClass}`}>
                    <div
                      dir="ltr"
                      className="pointer-events-none w-fit whitespace-nowrap rounded-[var(--radius-button)] bg-[var(--color-tooltip-bg)] text-[var(--color-tooltip-text)] px-2.5 py-1 tds-font-mono tds-tabular-nums text-[12px] font-medium leading-[1.35] shadow-[var(--shadow-card)]"
                    >
                      {text}
                    </div>
                  </div>
                </foreignObject>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Bottom Legend Strip */}
      <div
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        className="px-4 sm:px-5 py-3 mt-3 border-t border-[var(--color-divider)] flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-[var(--color-text-secondary)]"
      >
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--viz-active-node)] inline-block"
          />
          <span className="tds-tabular-nums">
            {copy.legend.active(isRealityHidden ? '؟؟' : activeCount)}
          </span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--viz-inactive-node)] inline-block"
          />
          <span className="tds-tabular-nums">
            {copy.legend.inactive(isRealityHidden ? '؟؟' : inactiveCount)}
          </span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-3 h-3 rounded-full border-2 border-[var(--viz-local-majority-ring)] inline-block"
          />
          <span>
            <bdi>{copy.legend.localMajority}</bdi>
          </span>
        </span>
      </div>
    </div>
  );
}
