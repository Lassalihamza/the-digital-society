import { useState } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import type { InvestigateCopy } from '../../i18n/investigateCopy';
import type {
  DistortionCurvePoint,
  ExposureHistogramBin,
} from '../../utils/majorityIllusionMath';

interface AnalyticsChartsRowProps {
  copy: InvestigateCopy['charts'];
  curvePoints: readonly DistortionCurvePoint[];
  histogramBins: readonly ExposureHistogramBin[];
  currentPrevalencePct: number;
  currentMirPct: number;
  isRealityHidden: boolean;
  onHoverBinNodes: (nodeIds: ReadonlySet<number> | null) => void;
}

const CHART_W = 480;
const CHART_H = 250;
const PAD_L = 46;
const PAD_R = 20;
const PAD_T = 22;
const PAD_B = 42;
const PLOT_W = CHART_W - PAD_L - PAD_R;
const PLOT_H = CHART_H - PAD_T - PAD_B;

function mapCurveX(pPct: number): number {
  const clamped = Math.min(35, Math.max(5, pPct));
  return PAD_L + ((clamped - 5) / 30) * PLOT_W;
}

function mapPctY(pct: number): number {
  const clamped = Math.min(100, Math.max(0, pct));
  return PAD_T + ((100 - clamped) / 100) * PLOT_H;
}

export function AnalyticsChartsRow({
  copy,
  curvePoints,
  histogramBins,
  currentPrevalencePct,
  currentMirPct,
  isRealityHidden,
  onHoverBinNodes,
}: AnalyticsChartsRowProps) {
  const [hoveredCurveIdx, setHoveredCurveIdx] = useState<number | null>(null);
  const [hoveredBinIdx, setHoveredBinIdx] = useState<number | null>(null);

  const hubsPath = curvePoints
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'} ${mapCurveX(pt.prevalencePct).toFixed(1)} ${mapPctY(pt.hubsMirPct).toFixed(1)}`,
    )
    .join(' ');

  const randomMeanPath = curvePoints
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'} ${mapCurveX(pt.prevalencePct).toFixed(1)} ${mapPctY(pt.randomMeanPct).toFixed(1)}`,
    )
    .join(' ');

  const bandPoints =
    curvePoints.length > 0
      ? [
          ...curvePoints.map(
            (pt) =>
              `${mapCurveX(pt.prevalencePct).toFixed(1)},${mapPctY(pt.randomHighPct).toFixed(1)}`,
          ),
          ...[...curvePoints]
            .reverse()
            .map(
              (pt) =>
                `${mapCurveX(pt.prevalencePct).toFixed(1)},${mapPctY(pt.randomLowPct).toFixed(1)}`,
            ),
        ].join(' ')
      : '';

  const showLiveDot =
    !isRealityHidden &&
    currentPrevalencePct >= 5 &&
    currentPrevalencePct <= 35;
  const liveDotX = mapCurveX(currentPrevalencePct);
  const liveDotY = mapPctY(currentMirPct);

  const maxBinCount = Math.max(
    25,
    ...histogramBins.map((b) => b.count),
  );
  const yTickStep = maxBinCount <= 50 ? 10 : 20;
  const yMaxScale = Math.ceil(maxBinCount / yTickStep) * yTickStep;
  const histYTicks: number[] = [];
  for (let v = 0; v <= yMaxScale; v += yTickStep) {
    histYTicks.push(v);
  }

  const slotW = PLOT_W / Math.max(1, histogramBins.length);
  const barW = Math.min(54, slotW * 0.62);
  const thresholdX = PAD_L + slotW * 3;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      {/* Chart 1: Live Distortion Curve (5%–35%) */}
      <article className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
            <TrendingUp
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-[var(--color-primary)] shrink-0"
            />
            <h3 className="text-[15px] font-semibold">
              {copy.distortion.title}
            </h3>
          </div>
          <p className="text-[12px] text-[var(--color-text-muted)]">
            {copy.distortion.subtitle}
          </p>
        </div>

        <div
          dir="ltr"
          className="rounded-[var(--radius-button)] bg-[var(--color-bg-paper)] border border-[var(--color-divider)] p-2 relative"
        >
          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            width="100%"
            height="auto"
            className="w-full h-auto block"
            role="img"
            aria-label={copy.distortion.title}
          >
            {/* >50% High Illusion Region background band */}
            <rect
              x={PAD_L}
              y={PAD_T}
              width={PLOT_W}
              height={mapPctY(50) - PAD_T}
              fill="var(--color-error-banner-bg)"
              fillOpacity="0.6"
            />
            <text
              x={PAD_L + PLOT_W - 4}
              y={PAD_T + 12}
              textAnchor="end"
              fill="var(--color-primary)"
              fontSize="9.5"
              className="tds-font-mono"
            >
              {copy.distortion.highIllusionRegionLabel}
            </text>

            {/* Horizontal Gridlines & Y Ticks */}
            {[0, 25, 50, 75, 100].map((tick) => {
              const y = mapPctY(tick);
              const isThreshold = tick === 50;
              return (
                <g key={tick}>
                  <line
                    x1={PAD_L}
                    y1={y}
                    x2={PAD_L + PLOT_W}
                    y2={y}
                    stroke={
                      isThreshold
                        ? 'var(--viz-local-majority-ring)'
                        : 'var(--color-divider)'
                    }
                    strokeWidth={isThreshold ? 1.25 : 1}
                    strokeDasharray={isThreshold ? '4 3' : undefined}
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fill={
                      isThreshold
                        ? 'var(--viz-local-majority-ring)'
                        : 'var(--color-text-muted)'
                    }
                    fontSize="10"
                    className="tds-font-mono tds-tabular-nums"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            {/* X Ticks (5% to 35%) */}
            {curvePoints.map((pt) => {
              const x = mapCurveX(pt.prevalencePct);
              return (
                <g key={pt.prevalencePct}>
                  <line
                    x1={x}
                    y1={PAD_T + PLOT_H}
                    x2={x}
                    y2={PAD_T + PLOT_H + 4}
                    stroke="var(--color-border)"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={PAD_T + PLOT_H + 16}
                    textAnchor="middle"
                    fill="var(--color-text-muted)"
                    fontSize="10"
                    className="tds-font-mono tds-tabular-nums"
                  >
                    {pt.prevalencePct}%
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={PAD_L}
              y1={PAD_T}
              x2={PAD_L}
              y2={PAD_T + PLOT_H}
              stroke="var(--color-border)"
              strokeWidth="1"
            />
            <line
              x1={PAD_L}
              y1={PAD_T + PLOT_H}
              x2={PAD_L + PLOT_W}
              y2={PAD_T + PLOT_H}
              stroke="var(--color-border)"
              strokeWidth="1"
            />

            {/* ±1σ Monte Carlo Band */}
            {bandPoints && (
              <polygon
                points={bandPoints}
                fill="var(--color-secondary-soft)"
                fillOpacity="0.9"
              />
            )}

            {/* Random Mean Line */}
            {randomMeanPath && (
              <path
                d={randomMeanPath}
                fill="none"
                stroke="var(--color-secondary)"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            )}

            {/* Hubs Exact Line */}
            {hubsPath && (
              <path
                d={hubsPath}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="2.5"
              />
            )}

            {/* Curve Vertices + Hit Targets */}
            {curvePoints.map((pt, idx) => {
              const cx = mapCurveX(pt.prevalencePct);
              const cyHub = mapPctY(pt.hubsMirPct);
              const cyRand = mapPctY(pt.randomMeanPct);
              const isHovered = hoveredCurveIdx === idx;
              return (
                <g
                  key={pt.prevalencePct}
                  onMouseEnter={() => setHoveredCurveIdx(idx)}
                  onMouseLeave={() =>
                    setHoveredCurveIdx((prev) => (prev === idx ? null : prev))
                  }
                >
                  <rect
                    x={cx - 22}
                    y={PAD_T}
                    width={44}
                    height={PLOT_H}
                    fill="transparent"
                    className="cursor-crosshair"
                  />
                  {isHovered && (
                    <line
                      x1={cx}
                      y1={PAD_T}
                      x2={cx}
                      y2={PAD_T + PLOT_H}
                      stroke="var(--color-border)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cyRand}
                    r={isHovered ? 4 : 2.8}
                    fill="var(--color-secondary)"
                  />
                  <circle
                    cx={cx}
                    cy={cyHub}
                    r={isHovered ? 4.5 : 3.2}
                    fill="var(--color-primary)"
                  />
                </g>
              );
            })}

            {/* Current Run Live State Marker */}
            {showLiveDot && (
              <g pointerEvents="none">
                <line
                  x1={liveDotX}
                  y1={liveDotY}
                  x2={liveDotX}
                  y2={PAD_T + PLOT_H}
                  stroke="var(--viz-active-node)"
                  strokeWidth="1.25"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={liveDotX}
                  cy={liveDotY}
                  r={7}
                  fill="var(--color-surface)"
                  fillOpacity="0.92"
                  stroke="var(--viz-active-node)"
                  strokeWidth="2"
                />
                <circle
                  cx={liveDotX}
                  cy={liveDotY}
                  r={3.5}
                  fill="var(--viz-active-node)"
                />
              </g>
            )}

            {/* X-axis caption */}
            <text
              x={PAD_L + PLOT_W / 2}
              y={CHART_H - 6}
              textAnchor="middle"
              fill="var(--color-text-secondary)"
              fontSize="10.5"
              className="tds-font-mono"
            >
              {copy.distortion.xAxisLabel}
            </text>

            {/* Hover Tooltip */}
            {hoveredCurveIdx !== null &&
              curvePoints[hoveredCurveIdx] &&
              (() => {
                const pt = curvePoints[hoveredCurveIdx];
                const rawX = mapCurveX(pt.prevalencePct);
                const boxW = 196;
                const bx = Math.min(
                  CHART_W - boxW - 6,
                  Math.max(PAD_L + 4, rawX - boxW / 2),
                );
                return (
                  <g pointerEvents="none">
                    <rect
                      x={bx}
                      y={PAD_T + 4}
                      width={boxW}
                      height={22}
                      rx={4}
                      fill="var(--color-tooltip-bg)"
                    />
                    <text
                      x={bx + boxW / 2}
                      y={PAD_T + 18}
                      textAnchor="middle"
                      fill="var(--color-tooltip-text)"
                      fontSize="10"
                      className="tds-font-mono tds-tabular-nums"
                    >
                      p={pt.prevalencePct}% | Hubs:{pt.hubsMirPct}% | Rand:{pt.randomMeanPct}%
                    </text>
                  </g>
                );
              })()}
          </svg>
        </div>

        {/* Chart 1 Legend */}
        <div
          dir="ltr"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] tds-font-mono text-[var(--color-text-secondary)]"
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-4 h-[2.5px] bg-[var(--color-primary)] inline-block"
            />
            <span>{copy.distortion.hubsLegend}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-4 border-t-2 border-dashed border-[var(--color-secondary)] inline-block"
            />
            <span>{copy.distortion.randomLegend}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-3 h-2.5 bg-[var(--color-secondary-soft)] border border-[var(--color-border)] inline-block"
            />
            <span>{copy.distortion.bandLegend}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-[var(--viz-active-node)] inline-block"
            />
            <span>{copy.distortion.currentStateLegend}</span>
          </span>
        </div>
      </article>

      {/* Chart 2: Local Exposure Distribution Histogram */}
      <article className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
            <BarChart3
              size={18}
              strokeWidth={1.75}
              aria-hidden="true"
              className="text-[var(--color-primary)] shrink-0"
            />
            <h3 className="text-[15px] font-semibold">
              {copy.histogram.title}
            </h3>
          </div>
          <p className="text-[12px] text-[var(--color-text-muted)]">
            {copy.histogram.subtitle}
          </p>
        </div>

        <div
          dir="ltr"
          className="rounded-[var(--radius-button)] bg-[var(--color-bg-paper)] border border-[var(--color-divider)] p-2"
        >
          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            width="100%"
            height="auto"
            className="w-full h-auto block"
            role="img"
            aria-label={copy.histogram.title}
            onMouseLeave={() => {
              setHoveredBinIdx(null);
              onHoverBinNodes(null);
            }}
          >
            {/* Horizontal Gridlines */}
            {histYTicks.map((val) => {
              const y = PAD_T + PLOT_H - (val / yMaxScale) * PLOT_H;
              return (
                <g key={val}>
                  <line
                    x1={PAD_L}
                    y1={y}
                    x2={PAD_L + PLOT_W}
                    y2={y}
                    stroke="var(--color-divider)"
                    strokeWidth="1"
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="var(--color-text-muted)"
                    fontSize="10"
                    className="tds-font-mono tds-tabular-nums"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line
              x1={PAD_L}
              y1={PAD_T}
              x2={PAD_L}
              y2={PAD_T + PLOT_H}
              stroke="var(--color-border)"
              strokeWidth="1"
            />
            <line
              x1={PAD_L}
              y1={PAD_T + PLOT_H}
              x2={PAD_L + PLOT_W}
              y2={PAD_T + PLOT_H}
              stroke="var(--color-border)"
              strokeWidth="1"
            />

            {/* 50% Strict Majority Vertical Divider */}
            <line
              x1={thresholdX}
              y1={PAD_T}
              x2={thresholdX}
              y2={PAD_T + PLOT_H}
              stroke="var(--viz-local-majority-ring)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x={thresholdX + 5}
              y={PAD_T + 11}
              textAnchor="start"
              fill="var(--viz-local-majority-ring)"
              fontSize="9.5"
              fontWeight="600"
              className="tds-font-mono"
            >
              {copy.histogram.thresholdLabel}
            </text>

            {/* 5 Histogram Bars */}
            {histogramBins.map((bin, idx) => {
              const count = isRealityHidden ? 0 : bin.count;
              const barH = (count / yMaxScale) * PLOT_H;
              const xCenter = PAD_L + slotW * (idx + 0.5);
              const bx = xCenter - barW / 2;
              const by = PAD_T + PLOT_H - barH;
              const isHovered = hoveredBinIdx === idx;
              const fillColor = bin.isMajorityBin
                ? 'var(--viz-local-majority-ring)'
                : 'var(--viz-inactive-node)';

              return (
                <g
                  key={bin.id}
                  tabIndex={isRealityHidden ? -1 : 0}
                  role="button"
                  aria-label={`${bin.label}: ${isRealityHidden ? '?' : bin.count} ${copy.histogram.yAxisLabel}`}
                  onMouseEnter={() => {
                    if (isRealityHidden) return;
                    setHoveredBinIdx(idx);
                    onHoverBinNodes(new Set<number>(bin.nodeIds));
                  }}
                  onFocus={() => {
                    if (isRealityHidden) return;
                    setHoveredBinIdx(idx);
                    onHoverBinNodes(new Set<number>(bin.nodeIds));
                  }}
                  onBlur={() => {
                    setHoveredBinIdx(null);
                    onHoverBinNodes(null);
                  }}
                  className={isRealityHidden ? 'cursor-default' : 'cursor-pointer outline-none'}
                >
                  <rect
                    x={PAD_L + slotW * idx + 2}
                    y={PAD_T}
                    width={slotW - 4}
                    height={PLOT_H}
                    fill={isHovered ? 'var(--color-surface-muted)' : 'transparent'}
                    fillOpacity={isHovered ? 0.55 : 0}
                  />
                  <rect
                    x={bx}
                    y={by}
                    width={barW}
                    height={Math.max(0, barH)}
                    rx={2}
                    fill={fillColor}
                    fillOpacity={
                      hoveredBinIdx === null || isHovered ? 0.92 : 0.42
                    }
                    stroke={
                      isHovered
                        ? 'var(--viz-focused-node)'
                        : 'transparent'
                    }
                    strokeWidth={isHovered ? 1.5 : 0}
                  />
                  <text
                    x={xCenter}
                    y={Math.max(PAD_T + 12, by - 5)}
                    textAnchor="middle"
                    fill="var(--color-text-primary)"
                    fontSize="11"
                    fontWeight="600"
                    className="tds-font-mono tds-tabular-nums"
                  >
                    {isRealityHidden ? '??' : bin.count}
                  </text>
                  <text
                    x={xCenter}
                    y={PAD_T + PLOT_H + 16}
                    textAnchor="middle"
                    fill={
                      bin.isMajorityBin
                        ? 'var(--viz-local-majority-ring)'
                        : 'var(--color-text-muted)'
                    }
                    fontSize="10"
                    fontWeight={bin.isMajorityBin ? '600' : '400'}
                    className="tds-font-mono tds-tabular-nums"
                  >
                    {bin.label}
                  </text>
                </g>
              );
            })}

            {/* X-axis caption */}
            <text
              x={PAD_L + PLOT_W / 2}
              y={CHART_H - 6}
              textAnchor="middle"
              fill="var(--color-text-secondary)"
              fontSize="10.5"
              className="tds-font-mono"
            >
              {copy.histogram.xAxisLabel}
            </text>
          </svg>
        </div>

        {/* Chart 2 Legend */}
        <div
          dir="ltr"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] tds-font-mono text-[var(--color-text-secondary)]"
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-[2px] bg-[var(--viz-inactive-node)] inline-block"
            />
            <span>{copy.histogram.inactiveBinsLegend}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-[2px] bg-[var(--viz-local-majority-ring)] inline-block"
            />
            <span>{copy.histogram.majorityBinsLegend}</span>
          </span>
        </div>
      </article>
    </section>
  );
}
