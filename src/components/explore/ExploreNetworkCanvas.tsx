import { useEffect, useMemo, useRef, useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import type { NetworkEdge, NetworkNode } from '../../data/exp01Network';
import type { Exp01Strategy } from '../../context/PlatformContext';
import type { ExploreCopy } from '../../i18n/exploreCopy';
import type { Language } from '../../types/platform';
import {
  computeNodeExposureStats,
  computeNodeRadius,
} from '../../utils/majorityIllusionMath';
import { ObservationPlateOverlay } from '../common/ObservationPlateOverlay';

interface ExploreNetworkCanvasProps {
  language: Language;
  copy: ExploreCopy['canvas'];
  nodes: readonly NetworkNode[];
  edges: readonly NetworkEdge[];
  activeNodeIds: ReadonlySet<number>;
  localMajorityIds: ReadonlySet<number>;
  selectedNodeId: number | null;
  strategy: Exp01Strategy;
  onSelectNode: (nodeId: number) => void;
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

export function ExploreNetworkCanvas({
  language,
  copy,
  nodes,
  edges,
  activeNodeIds,
  localMajorityIds,
  selectedNodeId,
  strategy,
  onSelectNode,
  onReset,
}: ExploreNetworkCanvasProps) {
  const activeCount = activeNodeIds.size;
  const inactiveCount = nodes.length - activeCount;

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

  const [hoveredNodeId, setHoveredNodeId] = useState<number | null>(null);
  const [rippleState, setRippleState] = useState<{
    key: number;
    nodeIds: Set<number>;
  } | null>(null);
  const prevActiveRef = useRef<Set<number> | null>(null);

  useEffect(() => {
    const prev = prevActiveRef.current;
    prevActiveRef.current = new Set(activeNodeIds);
    if (!prev) return;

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
  }, [activeNodeIds]);

  const selectedNode =
    selectedNodeId !== null ? canvasNodes[selectedNodeId] ?? null : null;
  const hoveredNode =
    hoveredNodeId !== null ? canvasNodes[hoveredNodeId] ?? null : null;

  return (
    <div className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)] overflow-hidden">
      {/* Top Card Bar */}
      <div className="px-4 sm:px-5 py-3 border-b border-[var(--color-divider)] flex flex-wrap items-center justify-between gap-3">
        <span
          dir="ltr"
          className="tds-font-mono text-[12px] font-semibold tracking-[0.04em] text-[var(--color-primary)]"
        >
          {copy.eyebrow}
        </span>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-[var(--radius-button)] text-[13px] font-medium text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
        >
          <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{copy.resetLabel}</span>
        </button>
      </div>

      {/* Instruction Hint Banner */}
      <div className="px-4 sm:px-5 pt-4">
        <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] px-3.5 py-2.5 flex items-center gap-2.5 text-[13px] text-[var(--color-text-secondary)]">
          <Info
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-[var(--color-text-secondary)] shrink-0"
          />
          <span>
            {strategy === 'manual' ? copy.hintChallenge : copy.hintCompare}
          </span>
        </div>
      </div>

      {/* 100-Node Interactive Graph Canvas (Non-mirrored dir="ltr") */}
      <div className="px-4 sm:px-5 pt-3">
        <div
          dir="ltr"
          className="relative tds-dot-plate rounded-[var(--radius-card)] border border-[var(--color-border)] overflow-hidden min-h-[340px] lg:min-h-[500px] pb-4 flex items-center justify-center"
        >
          <ObservationPlateOverlay plateLabel="FIG. 02 · INTERACTIVE TOPOLOGY (N=100)" />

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
                const isIncident =
                  selectedNodeId !== null &&
                  (edge.source === selectedNodeId || edge.target === selectedNodeId);

                return (
                  <line
                    key={edge.id}
                    x1={a.cx}
                    y1={a.cy}
                    x2={b.cx}
                    y2={b.cy}
                    stroke={
                      isIncident
                        ? 'var(--viz-highlighted-edge)'
                        : 'var(--viz-default-edge)'
                    }
                    strokeWidth={isIncident ? 1.75 : 1}
                    strokeOpacity={isIncident ? 1 : 0.65}
                    className="transition-[stroke,stroke-width,stroke-opacity] duration-300 ease-out motion-reduce:transition-none"
                  />
                );
              })}
            </g>

            {/* 100 Interactive Nodes */}
            <g>
              {canvasNodes.map((node) => {
                const isActive = activeNodeIds.has(node.id);
                const hasMajority = localMajorityIds.has(node.id);
                const isSelected = selectedNodeId === node.id;
                const isHovered = hoveredNodeId === node.id;
                const stats = computeNodeExposureStats(node, activeNodeIds);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.cx} ${node.cy})`}
                    role="button"
                    tabIndex={0}
                    aria-label={copy.nodeAriaLabel({
                      id: node.id,
                      isActive,
                      degree: stats.degree,
                      activeNeighbors: stats.activeNeighbors,
                      localExposurePct: stats.pct,
                    })}
                    aria-pressed={strategy === 'manual' ? isActive : isSelected}
                    onClick={() => onSelectNode(node.id)}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() =>
                      setHoveredNodeId((prev) => (prev === node.id ? null : prev))
                    }
                    onFocus={() => setHoveredNodeId(node.id)}
                    onBlur={() =>
                      setHoveredNodeId((prev) => (prev === node.id ? null : prev))
                    }
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onSelectNode(node.id);
                      }
                    }}
                    className="cursor-pointer outline-none focus-visible:outline-3 focus-visible:outline-[var(--color-focus)]"
                  >
                    {/* Invisible comfortable hit area for small nodes */}
                    <circle
                      cx="0"
                      cy="0"
                      r={Math.max(14, node.r + 5)}
                      fill="transparent"
                    />

                    {/* Subtle Hover Ring */}
                    {isHovered && !isSelected && (
                      <circle
                        cx="0"
                        cy="0"
                        r={node.r + (hasMajority ? 5.6 : 3.2)}
                        fill="none"
                        stroke="var(--color-tooltip-bg)"
                        strokeWidth="1.5"
                        strokeOpacity="0.65"
                      />
                    )}

                    {/* Activation Ripple Ring */}
                    {rippleState && rippleState.nodeIds.has(node.id) && (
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
                        strokeWidth="2"
                        className="tds-majority-ring-enter"
                      />
                    )}

                    {/* Focused / Selected POV Ring */}
                    {isSelected && (
                      <circle
                        cx="0"
                        cy="0"
                        r={node.r + (hasMajority ? 6.5 : 4)}
                        fill="none"
                        stroke="var(--viz-focused-node)"
                        strokeWidth="2.5"
                      />
                    )}

                    {/* Node Fill Circle */}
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
                      strokeWidth="1.5"
                      className="transition-[fill,stroke] duration-300 ease-out motion-reduce:transition-none"
                    />
                  </g>
                );
              })}
            </g>

            {/* Floating #ID Tag Above Selected POV Node */}
            {selectedNode && (
              <g
                transform={`translate(${selectedNode.cx} ${
                  selectedNode.cy < 54
                    ? selectedNode.cy + selectedNode.r + 22
                    : selectedNode.cy - selectedNode.r - 16
                })`}
                pointerEvents="none"
              >
                <rect
                  x="-19"
                  y="-10"
                  width="38"
                  height="18"
                  rx="2"
                  fill="var(--color-primary)"
                />
                <text
                  x="0"
                  y="2.5"
                  textAnchor="middle"
                  fill="var(--color-text-inverted)"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  #{selectedNode.id}
                </text>
              </g>
            )}

            {/* Hover / Focus Degree Discovery Tooltip */}
            {hoveredNode && (() => {
              const boxWidth = 220;
              const tx = Math.min(
                SVG_WIDTH - boxWidth - 8,
                Math.max(8, hoveredNode.cx - boxWidth / 2),
              );
              const badgeIsAboveSelected =
                selectedNode !== null &&
                hoveredNode.id === selectedNode.id &&
                selectedNode.cy >= 54;
              const placeBelow = hoveredNode.cy < 62 || badgeIsAboveSelected;
              const ty = placeBelow
                ? Math.min(SVG_HEIGHT - 36, hoveredNode.cy + hoveredNode.r + 12)
                : Math.max(6, hoveredNode.cy - hoveredNode.r - 36);
              const alignClass =
                hoveredNode.cx < 115
                  ? 'justify-start'
                  : hoveredNode.cx > SVG_WIDTH - 115
                    ? 'justify-end'
                    : 'justify-center';

              return (
                <foreignObject
                  x={tx}
                  y={ty}
                  width={boxWidth}
                  height={36}
                  pointerEvents="none"
                >
                  <div className={`w-full flex pointer-events-none ${alignClass}`}>
                    <div
                      dir={language === 'ar' ? 'rtl' : 'ltr'}
                      className="pointer-events-none w-fit whitespace-nowrap rounded-[var(--radius-button)] bg-[var(--color-tooltip-bg)] text-[var(--color-tooltip-text)] px-2.5 py-1 text-[12px] font-medium leading-[1.35] shadow-[var(--shadow-card)]"
                    >
                      {copy.nodeTooltip(hoveredNode.id, hoveredNode.degree)}
                    </div>
                  </div>
                </foreignObject>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Bottom 4-Item Legend Strip */}
      <div
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        className="px-4 sm:px-5 py-3 mt-3 border-t border-[var(--color-divider)] flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-[var(--color-text-secondary)]"
      >
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--viz-active-node)] inline-block"
          />
          <span className="tds-tabular-nums">{copy.legend.active(activeCount)}</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--viz-inactive-node)] inline-block"
          />
          <span className="tds-tabular-nums">
            {copy.legend.inactive(inactiveCount)}
          </span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-3 h-3 rounded-full border-2 border-[var(--viz-local-majority-ring)] inline-block"
          />
          <span>{copy.legend.localMajority}</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-3 h-3 rounded-full border-2 border-[var(--viz-focused-node)] inline-block"
          />
          <span className="tds-tabular-nums">
            {copy.legend.selectedUser(selectedNodeId)}
          </span>
        </span>
      </div>
    </div>
  );
}
