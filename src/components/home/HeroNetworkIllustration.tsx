import { useEffect, useState } from 'react';
import { prefersCalmMotion } from '../../utils/motion';
import { ObservationPlateOverlay } from '../common/ObservationPlateOverlay';

interface HeroNetworkIllustrationProps {
  captionLeft: string;
  captionRight: string;
  ariaLabel: string;
}

interface NetworkFigure {
  id: string;
  x: number;
  y: number;
  scale: number;
  fill: string;
}

interface NetworkEdge {
  from: string;
  to: string;
}

const FIGURES: readonly NetworkFigure[] = [
  // Sage — 3 figures (upper-left, upper-right, lower-right)
  { id: 'f1', x: 78, y: 102, scale: 1, fill: 'var(--color-secondary)' },
  { id: 'f3', x: 374, y: 84, scale: 1, fill: 'var(--color-secondary)' },
  { id: 'f11', x: 404, y: 274, scale: 1, fill: 'var(--color-secondary)' },

  // Terracotta — 4 figures (2 larger central hubs + bottom-left + far-right)
  { id: 'f2', x: 196, y: 76, scale: 1.25, fill: 'var(--viz-active-node)' },
  { id: 'f7', x: 262, y: 212, scale: 1.25, fill: 'var(--viz-active-node)' },
  { id: 'f9', x: 86, y: 264, scale: 1, fill: 'var(--viz-active-node)' },
  { id: 'f4', x: 430, y: 146, scale: 1, fill: 'var(--viz-active-node)' },

  // Warm gray — 4 figures (mid-left, mid-upper-center, mid-right, bottom-center)
  { id: 'f6', x: 150, y: 192, scale: 1, fill: 'var(--viz-inactive-node)' },
  { id: 'f5', x: 292, y: 132, scale: 1, fill: 'var(--viz-inactive-node)' },
  { id: 'f8', x: 364, y: 202, scale: 1, fill: 'var(--viz-inactive-node)' },
  { id: 'f10', x: 288, y: 292, scale: 1, fill: 'var(--viz-inactive-node)' },
];

const FIGURE_BY_ID: Record<string, NetworkFigure> = Object.fromEntries(
  FIGURES.map((figure) => [figure.id, figure]),
);

const EDGES: readonly NetworkEdge[] = [
  { from: 'f1', to: 'f2' },
  { from: 'f1', to: 'f6' },
  { from: 'f2', to: 'f3' },
  { from: 'f2', to: 'f6' },
  { from: 'f2', to: 'f7' },
  { from: 'f3', to: 'f5' },
  { from: 'f3', to: 'f4' },
  { from: 'f4', to: 'f8' },
  { from: 'f5', to: 'f7' },
  { from: 'f6', to: 'f7' },
  { from: 'f6', to: 'f9' },
  { from: 'f6', to: 'f10' },
  { from: 'f7', to: 'f8' },
  { from: 'f7', to: 'f10' },
  { from: 'f8', to: 'f11' },
  { from: 'f10', to: 'f11' },
];

// 4 predefined calm documentary communication paths along existing edges
const SIGNAL_PATHS: ReadonlyArray<{
  from: string;
  to: string;
  color: string;
}> = [
  { from: 'f1', to: 'f2', color: 'var(--color-secondary)' },
  { from: 'f2', to: 'f7', color: 'var(--color-primary)' },
  { from: 'f7', to: 'f8', color: 'var(--color-primary)' },
  { from: 'f8', to: 'f11', color: 'var(--color-secondary)' },
];

const BODY_PATH =
  'M -6 -15 C -11 -15 -13 -12 -13 -7 L -13 7 C -13 9.5 -10.5 10 -8.5 9.5 L -7.5 9 L -7.2 28 C -7.2 30.5 -2.2 30.5 -2.2 28 L -1.8 13 Q 0 11.5 1.8 13 L 2.2 28 C 2.2 30.5 7.2 30.5 7.2 28 L 7.5 9 L 8.5 9.5 C 10.5 10 13 9.5 13 7 L 13 -7 C 13 -12 11 -15 6 -15 Q 0 -13.5 -6 -15 Z';

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function HeroNetworkIllustration({
  captionLeft,
  captionRight,
  ariaLabel,
}: HeroNetworkIllustrationProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [signalDot, setSignalDot] = useState<{
    x: number;
    y: number;
    opacity: number;
    color: string;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (reducedQuery?.matches) {
      setSignalDot(null);
      return;
    }

    let pathIdx = 0;
    let rafId: number | null = null;
    let intervalId: number | null = null;

    const triggerPulse = () => {
      if (prefersCalmMotion()) return;
      const spec = SIGNAL_PATHS[pathIdx % SIGNAL_PATHS.length];
      pathIdx += 1;
      const start = FIGURE_BY_ID[spec.from];
      const end = FIGURE_BY_ID[spec.to];
      if (!start || !end) return;

      const t0 = performance.now();
      const duration = 1400;

      const frame = (now: number) => {
        const rawT = Math.min(1, (now - t0) / duration);
        const eased = easeInOutQuad(rawT);
        const x = start.x + (end.x - start.x) * eased;
        const y = start.y + (end.y - start.y) * eased;
        const opacity = Number((Math.sin(Math.PI * rawT) * 0.88).toFixed(3));

        setSignalDot({ x, y, opacity, color: spec.color });

        if (rawT < 1) {
          rafId = window.requestAnimationFrame(frame);
        } else {
          setSignalDot(null);
          rafId = null;
        }
      };

      rafId = window.requestAnimationFrame(frame);
    };

    const initialTimer = window.setTimeout(triggerPulse, 900);
    intervalId = window.setInterval(triggerPulse, 3500);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        setSignalDot(null);
      }
    };
    reducedQuery?.addEventListener?.('change', handleMotionChange);

    return () => {
      window.clearTimeout(initialTimer);
      if (intervalId !== null) window.clearInterval(intervalId);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      reducedQuery?.removeEventListener?.('change', handleMotionChange);
    };
  }, []);

  return (
    <figure
      dir="ltr"
      className="m-0 bg-[var(--color-surface-muted)] border border-[var(--color-border)] rounded-[var(--radius-card)] overflow-hidden shadow-[var(--shadow-card)]"
    >
      <div className="relative tds-dot-plate p-3 sm:p-4">
        <ObservationPlateOverlay />

        <svg
          viewBox="0 0 480 340"
          width="100%"
          className="relative z-0 w-full h-auto block"
          role="img"
          aria-label={ariaLabel}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="tds-hatch-normal"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="5"
                stroke="var(--color-text-primary)"
                strokeWidth="1"
                strokeOpacity="0.14"
              />
            </pattern>
            <pattern
              id="tds-hatch-hub"
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="4"
                stroke="var(--color-text-primary)"
                strokeWidth="0.8"
                strokeOpacity="0.14"
              />
            </pattern>
          </defs>

          {/* Network Connections (behind all figures) */}
          <g fill="none" strokeLinecap="round">
            {EDGES.map((edge) => {
              const source = FIGURE_BY_ID[edge.from];
              const target = FIGURE_BY_ID[edge.to];
              const isConnected =
                hoveredId !== null &&
                (edge.from === hoveredId || edge.to === hoveredId);
              const isDimmed = hoveredId !== null && !isConnected;

              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={source.x}
                  y1={source.y}
                  x2={target.x}
                  y2={target.y}
                  stroke={
                    isConnected
                      ? 'var(--viz-highlighted-edge)'
                      : 'var(--viz-default-edge)'
                  }
                  strokeWidth={isConnected ? 1.75 : 1.25}
                  strokeOpacity={isDimmed ? 0.55 : 1}
                  className="transition-[stroke,stroke-width,stroke-opacity] duration-200 ease-out motion-reduce:transition-none"
                />
              );
            })}
          </g>

          {/* Calm Ambient Communication Signal Dot */}
          {signalDot && (
            <circle
              cx={signalDot.x}
              cy={signalDot.y}
              r={3.5}
              fill={signalDot.color}
              fillOpacity={signalDot.opacity}
              pointerEvents="none"
            />
          )}

          {/* 11 Stylized Standing Editorial Human Figures */}
          <g>
            {FIGURES.map((figure) => {
              const isHovered = hoveredId === figure.id;
              const strokeW = (isHovered ? 2.35 : 1.75) / figure.scale;
              const hatchPatternId =
                figure.scale > 1 ? 'url(#tds-hatch-hub)' : 'url(#tds-hatch-normal)';

              return (
                <g
                  key={figure.id}
                  transform={`translate(${figure.x} ${figure.y}) scale(${figure.scale})`}
                  onMouseEnter={() => setHoveredId(figure.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-default"
                >
                  <g
                    transform={isHovered ? 'scale(1.03)' : 'scale(1)'}
                    className="transition-transform duration-200 ease-out motion-reduce:transition-none"
                  >
                    {/* Base Fill */}
                    <circle cx="0" cy="-23.5" r="6.5" fill={figure.fill} />
                    <path d={BODY_PATH} fill={figure.fill} />

                    {/* Print Hatching + Editorial Ink Outline */}
                    <circle
                      cx="0"
                      cy="-23.5"
                      r="6.5"
                      fill={hatchPatternId}
                      stroke="var(--color-text-primary)"
                      strokeWidth={strokeW}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-[stroke-width] duration-200 ease-out motion-reduce:transition-none"
                    />
                    <path
                      d={BODY_PATH}
                      fill={hatchPatternId}
                      stroke="var(--color-text-primary)"
                      strokeWidth={strokeW}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-[stroke-width] duration-200 ease-out motion-reduce:transition-none"
                    />

                    {/* Subtle Arm-to-Torso Separation Lines */}
                    <path
                      d="M -8 -5 L -8 8.5 M 8 -5 L 8 8.5"
                      fill="none"
                      stroke="var(--color-text-primary)"
                      strokeWidth={strokeW * 0.9}
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <figcaption className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 md:px-5 py-3 flex items-center justify-between gap-2">
        <span className="tds-font-en-editorial text-[12px] font-semibold tracking-[0.04em] text-[var(--color-text-muted)]">
          {captionLeft}
        </span>
        <span className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)]">
          {captionRight}
        </span>
      </figcaption>
    </figure>
  );
}
