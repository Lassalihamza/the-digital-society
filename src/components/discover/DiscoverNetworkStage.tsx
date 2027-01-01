import { useMemo } from 'react';
import { EXP01_NETWORK } from '../../data/exp01Network';
import { DISCOVER_COPY } from '../../i18n/discoverCopy';
import { usePlatform, type DiscoverBeat } from '../../context/PlatformContext';
import { ObservationPlateOverlay } from '../common/ObservationPlateOverlay';

interface DiscoverNetworkStageProps {
  beat: DiscoverBeat;
}

const SVG_CENTER_X = 210;
const SVG_CENTER_Y = 190;
const SVG_SPAN = 360;

function toSvg(norm: number, center: number): number {
  return Number((center + (norm - 0.5) * SVG_SPAN).toFixed(2));
}

function PersonSilhouette({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`} fill="var(--color-text-inverted)" aria-hidden="true">
      <circle cx="0" cy="-3.2" r="2.1" />
      <path d="M -3.8 4.4 C -3.8 1.5 -2.2 0.2 0 0.2 C 2.2 0.2 3.8 1.5 3.8 4.4 Z" />
    </g>
  );
}

export function DiscoverNetworkStage({ beat }: DiscoverNetworkStageProps) {
  const { language } = usePlatform();
  const copy = DISCOVER_COPY[language].stage;

  const svgPoints = useMemo(
    () =>
      EXP01_NETWORK.nodes.map((node) => ({
        ...node,
        sx: toSvg(node.x, SVG_CENTER_X),
        sy: toSvg(node.y, SVG_CENTER_Y),
      })),
    [],
  );

  const innerEdges = useMemo(
    () => EXP01_NETWORK.edges.filter((edge) => edge.source === 0),
    [],
  );

  const outerEdges = useMemo(
    () => EXP01_NETWORK.edges.filter((edge) => edge.source !== 0),
    [],
  );

  const ariaLabel =
    beat === 1
      ? copy.canvasAriaLabels.beat1
      : beat === 2
        ? copy.canvasAriaLabels.beat2
        : copy.canvasAriaLabels.beat3;

  return (
    <div
      dir="ltr"
      className="bg-[var(--color-surface-muted)] border border-[var(--color-border)] rounded-[var(--radius-card)] overflow-hidden flex flex-col justify-between lg:min-h-[420px]"
    >
      <div className="relative tds-dot-plate px-3 pt-3 pb-7 flex-1 flex items-center justify-center">
        <ObservationPlateOverlay plateLabel="FIG. 01 · LOCAL SAMPLE vs. GLOBAL GRAPH" />

        <svg
          viewBox="0 0 420 380"
          width="100%"
          className="relative z-0 w-full h-auto block"
          role="img"
          aria-label={ariaLabel}
          xmlns="http://www.w3.org/2000/svg"
        >
          <g
            className={`tds-network-camera ${
              beat === 1 ? 'tds-network-camera--zoomed' : 'tds-network-camera--full'
            }`}
          >
            {/* Outer Network Edges (fade in on Beat 2 & Beat 3) */}
            <g
              className="tds-network-fade"
              opacity={beat === 1 ? 0 : 1}
              fill="none"
              strokeLinecap="round"
            >
              {outerEdges.map((edge) => {
                const a = svgPoints[edge.source];
                const b = svgPoints[edge.target];
                const touchesHub = a.isHub || b.isHub;
                const highlightHubEdge = beat === 3 && touchesHub;

                return (
                  <line
                    key={edge.id}
                    x1={a.sx}
                    y1={a.sy}
                    x2={b.sx}
                    y2={b.sy}
                    stroke={
                      highlightHubEdge
                        ? 'var(--viz-highlighted-edge)'
                        : 'var(--viz-default-edge)'
                    }
                    strokeWidth={highlightHubEdge ? 1.75 : 1}
                    strokeOpacity={
                      beat === 3 ? (highlightHubEdge ? 0.9 : 0.4) : 0.78
                    }
                  />
                );
              })}
            </g>

            {/* Immediate Circle Edges (Node 0 <-> Nodes 1..6, persistent across all 3 beats) */}
            <g fill="none" strokeLinecap="round">
              {innerEdges.map((edge) => {
                const a = svgPoints[edge.source];
                const b = svgPoints[edge.target];
                const highlightHubEdge = beat === 3 && b.isHub;

                return (
                  <line
                    key={edge.id}
                    x1={a.sx}
                    y1={a.sy}
                    x2={b.sx}
                    y2={b.sy}
                    stroke={
                      highlightHubEdge
                        ? 'var(--viz-highlighted-edge)'
                        : 'var(--viz-default-edge)'
                    }
                    strokeWidth={beat === 1 ? 0.85 : highlightHubEdge ? 1.75 : 1.15}
                  />
                );
              })}
            </g>

            {/* Outer Network Nodes (7..99) */}
            <g className="tds-network-fade" opacity={beat === 1 ? 0 : 1}>
              {svgPoints.slice(7).map((node) => {
                const hasMajorityRing =
                  beat === 3 && EXP01_NETWORK.localMajorityNodeIds.has(node.id);

                return (
                  <g key={node.id} transform={`translate(${node.sx} ${node.sy})`}>
                    {hasMajorityRing && (
                      <circle
                        cx="0"
                        cy="0"
                        r="8.2"
                        fill="none"
                        stroke="var(--viz-local-majority-ring)"
                        strokeWidth="1.75"
                      />
                    )}
                    <circle
                      cx="0"
                      cy="0"
                      r={node.isActive ? 6.6 : 4.3}
                      fill={
                        node.isActive
                          ? 'var(--viz-active-node)'
                          : 'var(--viz-inactive-node)'
                      }
                      stroke={node.isActive ? 'var(--color-text-primary)' : 'var(--color-bg-paper)'}
                      strokeWidth={node.isActive ? 1.25 : 1}
                    />
                  </g>
                );
              })}
            </g>

            {/* Immediate Circle Nodes (1..6, persistent during zoom-out) */}
            <g>
              {svgPoints.slice(1, 7).map((node) => {
                const radius =
                  beat === 1 ? 9.2 : node.isActive ? 6.6 : 4.5;

                return (
                  <g key={node.id} transform={`translate(${node.sx} ${node.sy})`}>
                    <circle
                      cx="0"
                      cy="0"
                      r={radius}
                      fill={
                        node.isActive
                          ? 'var(--viz-active-node)'
                          : 'var(--viz-inactive-node)'
                      }
                      stroke="var(--color-bg-paper)"
                      strokeWidth={beat === 1 ? 1 : 1.15}
                      className="transition-[r] duration-500 ease-out motion-reduce:transition-none"
                    />
                    <g
                      className="tds-network-fade"
                      opacity={beat === 1 ? 1 : 0}
                    >
                      <PersonSilhouette scale={0.92} />
                    </g>
                  </g>
                );
              })}
            </g>

            {/* Node 0 ("You" / "أنت", always centered and preserved across Beats 1, 2, 3) */}
            <g transform={`translate(${svgPoints[0].sx} ${svgPoints[0].sy})`}>
              {/* Local Majority Ring (Beat 1 framing & Beat 3 condition) */}
              {(beat === 1 || beat === 3) && (
                <circle
                  cx="0"
                  cy="0"
                  r={beat === 1 ? 15.8 : 12.2}
                  fill="none"
                  stroke="var(--viz-local-majority-ring)"
                  strokeWidth={beat === 1 ? 1.1 : 1.75}
                />
              )}

              {/* Focus Ring in Beat 2 so user tracks their center circle in the 100-node network */}
              {beat === 2 && (
                <circle
                  cx="0"
                  cy="0"
                  r="11.5"
                  fill="none"
                  stroke="var(--viz-focused-node)"
                  strokeWidth="1.75"
                />
              )}

              <circle
                cx="0"
                cy="0"
                r={beat === 1 ? 13.2 : 7.2}
                fill="var(--viz-focused-node)"
                stroke="var(--color-bg-paper)"
                strokeWidth={beat === 1 ? 1.2 : 1.4}
                className="transition-[r] duration-500 ease-out motion-reduce:transition-none"
              />

              {/* Beat 1 zoomed-in "You" silhouette + label */}
              <g className="tds-network-fade" opacity={beat === 1 ? 1 : 0}>
                <g transform="translate(0 -2.6)">
                  <PersonSilhouette scale={1.05} />
                </g>
                <text
                  x="0"
                  y="7.8"
                  textAnchor="middle"
                  fill="var(--color-text-inverted)"
                  fontSize="5.4"
                  fontWeight="600"
                  fontFamily="var(--font-interface)"
                >
                  {copy.youLabel}
                </text>
              </g>
            </g>
          </g>
        </svg>
      </div>

      {/* Compact Semantic Key */}
      <div
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3 pt-2 pb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-[var(--color-text-secondary)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--viz-focused-node)] inline-block"
          />
          <span>{beat === 1 ? copy.legend.beat1You : copy.legend.you}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--viz-active-node)] inline-block"
          />
          <span>{beat === 1 ? copy.legend.beat1Active : copy.legend.active}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[var(--viz-inactive-node)] inline-block"
          />
          <span>{beat === 1 ? copy.legend.beat1Inactive : copy.legend.inactive}</span>
        </span>
        {beat === 3 && (
          <>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-3.5 h-[2px] bg-[var(--viz-highlighted-edge)] inline-block"
              />
              <span>{copy.legend.hubEdge}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full border-2 border-[var(--viz-local-majority-ring)] inline-block"
              />
              <span>{copy.legend.localMajority}</span>
            </span>
          </>
        )}
      </div>
    </div>
  );
}
