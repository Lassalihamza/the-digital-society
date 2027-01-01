import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, Circle } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { EXPERIMENTS, getPillarRoute } from '../../data/experiments';
import { buildSimUrl } from '../../engine/simState';
import type { BilingualText, PhenomenonId } from '../../types/phenomenon';
import { CopyTextButton } from '../common/CopyTextButton';

interface LabPageProps {
  phenomenonId: PhenomenonId;
  lead: string;
  children: ReactNode;
}

/** Page frame shared by the Study 02-04 labs: title first, then the lab. */
export function LabPage({ phenomenonId, lead, children }: LabPageProps) {
  const { language, navigate } = usePlatform();
  const experiment = EXPERIMENTS[phenomenonId];
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full max-w-full overflow-x-clip py-7 sm:py-10 focus:outline-none"
    >
      <div className="tds-container space-y-7">
        <header className="max-w-[70ch]">
          <h1 className="tds-font-display tds-type-h1 text-[var(--color-text-primary)]">
            {experiment.title[language]}
            {isRtl && (
              <bdi
                dir="ltr"
                className="me-3 inline-block tds-font-en-editorial text-[20px] sm:text-[24px] text-[var(--color-text-secondary)]"
              >
                {experiment.title.en}
              </bdi>
            )}
          </h1>
          <p className="mt-1 text-[16px] font-medium text-[var(--color-primary)]">
            {experiment.subtitle[language]}
          </p>
          <p className="tds-type-body mt-3 text-[var(--color-text-secondary)]">
            {lead}
          </p>
        </header>

        {children}

        <div className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate(getPillarRoute(experiment, 'applied'))}
            className="tds-btn-primary"
          >
            {isRtl ? 'طبّق ذلك في بحثك' : 'Apply this in your research'}
            <ForwardArrow size={17} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => navigate(getPillarRoute(experiment, 'theory'))}
            className="tds-btn-secondary"
          >
            {isRtl ? 'راجع التأصيل النظري' : 'Review the theory'}
          </button>
        </div>
      </div>
    </main>
  );
}

export function LabPanel({
  title,
  children,
  className = '',
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`min-w-0 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6 ${className}`}
    >
      {title && (
        <h2 className="tds-font-display mb-4 text-[19px] sm:text-[21px] text-[var(--color-text-primary)]">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

interface LabSliderProps {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format?: (value: number) => string;
  onChange: (value: number) => void;
}

export function LabSlider({
  label,
  hint,
  value,
  min,
  max,
  step = 1,
  format = (v) => `${v}%`,
  onChange,
}: LabSliderProps) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="text-[14px] font-medium text-[var(--color-text-primary)]"
        >
          {label}
        </label>
        <output
          htmlFor={id}
          dir="ltr"
          className="shrink-0 tds-font-mono tds-tabular-nums text-[14px] font-semibold text-[var(--color-text-primary)]"
        >
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        dir="ltr"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-describedby={hint ? `${id}-hint` : undefined}
        aria-valuetext={format(value)}
        onChange={(event) => onChange(Number(event.target.value))}
        className="tds-range-slider"
      />
      {hint && (
        <p
          id={`${id}-hint`}
          className="-mt-1.5 text-[13px] leading-[1.55] text-[var(--color-text-muted)]"
        >
          {hint}
        </p>
      )}
    </div>
  );
}

export interface LabStat {
  label: string;
  value: string;
  note?: string;
  color?: string;
}

/** A row of comparable numbers; the swatch ties a number to its chart mark. */
export function LabStats({ items }: { items: readonly LabStat[] }) {
  return (
    <dl className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-x-5 gap-y-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="border-t-2 pt-2"
          style={{ borderColor: item.color ?? 'var(--color-border)' }}
        >
          <dt className="text-[13px] leading-[1.45] text-[var(--color-text-secondary)]">
            {item.label}
          </dt>
          <dd
            dir="ltr"
            className="mt-1 tds-font-mono tds-tabular-nums text-[28px] font-semibold leading-none text-[var(--color-text-primary)] rtl:text-right"
          >
            {item.value}
          </dd>
          {item.note && (
            <dd className="mt-1 text-[12px] text-[var(--color-text-muted)]">
              {item.note}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

export interface LabMission {
  id: string;
  text: BilingualText;
  done: boolean;
}

/** Small open-ended goals. A mission stays ticked once it has been reached. */
export function LabMissions({ missions }: { missions: readonly LabMission[] }) {
  const { language } = usePlatform();
  const [reached, setReached] = useState<ReadonlySet<string>>(() => new Set());
  const nowDone = missions
    .filter((mission) => mission.done)
    .map((mission) => mission.id)
    .join('|');

  useEffect(() => {
    if (!nowDone) return;
    setReached((prev) => {
      const next = new Set([...prev, ...nowDone.split('|')]);
      return next.size === prev.size ? prev : next;
    });
  }, [nowDone]);

  return (
    <LabPanel
      title={language === 'ar' ? 'تحديات: هل تستطيع؟' : 'Challenges: can you…?'}
    >
      <ul className="space-y-3" aria-live="polite">
        {missions.map((mission) => {
          const isReached = reached.has(mission.id);
          return (
            <li key={mission.id} className="flex items-start gap-3">
              {isReached ? (
                <Check
                  size={18}
                  strokeWidth={2.5}
                  className="mt-1 shrink-0 text-[var(--color-success)]"
                  aria-label={language === 'ar' ? 'تحقق' : 'Reached'}
                />
              ) : (
                <Circle
                  size={18}
                  strokeWidth={1.5}
                  className="mt-1 shrink-0 text-[var(--color-text-muted)]"
                  aria-hidden="true"
                />
              )}
              <span
                className={`text-[15px] leading-[1.65] ${
                  isReached
                    ? 'text-[var(--color-text-primary)] font-medium'
                    : 'text-[var(--color-text-secondary)]'
                }`}
              >
                {mission.text[language]}
              </span>
            </li>
          );
        })}
      </ul>
    </LabPanel>
  );
}

export function ShareSimButton({ sim }: { sim: string }) {
  const { language } = usePlatform();
  return (
    <CopyTextButton
      getText={() => buildSimUrl(sim)}
      label={
        language === 'ar' ? 'نسخ رابط هذه الإعدادات' : 'Copy a link to these settings'
      }
    />
  );
}

export interface ChartSeries {
  label: string;
  color: string;
  values: readonly number[];
  dashed?: boolean;
}

interface LabLineChartProps {
  title: string;
  xLabel: string;
  series: readonly ChartSeries[];
  /** Highlighted x index, e.g. the current step. */
  marker: number;
}

/** 0-100% lines drawn at real pixel size, with crosshair and a table view. */
export function LabLineChart({
  title,
  xLabel,
  series,
  marker,
}: LabLineChartProps) {
  const { language } = usePlatform();
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(560);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.max(240, Math.round(entry.contentRect.width))),
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const height = 210;
  const left = 40;
  const right = 12;
  const top = 10;
  const bottom = 26;
  const count = series[0]?.values.length ?? 0;
  const x = (i: number) =>
    left + (i / Math.max(1, count - 1)) * (width - left - right);
  const y = (v: number) => top + (1 - v / 100) * (height - top - bottom);
  const active = Math.min(count - 1, hover ?? marker);

  return (
    <figure className="min-w-0">
      <figcaption className="text-[14px] font-medium text-[var(--color-text-primary)]">
        {title}
      </figcaption>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[var(--color-text-secondary)]">
        {series.map((line) => (
          <li key={line.label} className="inline-flex items-center gap-2">
            <svg width="22" height="6" aria-hidden="true">
              <line
                x1="0"
                x2="22"
                y1="3"
                y2="3"
                stroke={line.color}
                strokeWidth="2.5"
                strokeDasharray={line.dashed ? '6 4' : undefined}
              />
            </svg>
            {line.label}
            <strong
              dir="ltr"
              className="tds-font-mono tds-tabular-nums font-semibold text-[var(--color-text-primary)]"
            >
              {Math.round(line.values[active] ?? 0)}%
            </strong>
          </li>
        ))}
      </ul>
      <div ref={boxRef} dir="ltr" className="mt-2">
        <svg
          width={width}
          height={height}
          className="block touch-pan-y"
          role="img"
          aria-label={title}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            const ratio =
              (event.clientX - box.left - left) / (width - left - right);
            setHover(
              Math.min(count - 1, Math.max(0, Math.round(ratio * (count - 1)))),
            );
          }}
          onPointerLeave={() => setHover(null)}
        >
          {[0, 50, 100].map((tick) => (
            <g key={tick}>
              <line
                x1={left}
                x2={width - right}
                y1={y(tick)}
                y2={y(tick)}
                stroke="var(--color-border)"
              />
              <text
                x={left - 6}
                y={y(tick) + 4}
                textAnchor="end"
                fontSize="12"
                fill="var(--color-text-muted)"
              >
                {tick}%
              </text>
            </g>
          ))}
          <line
            x1={x(active)}
            x2={x(active)}
            y1={top}
            y2={height - bottom}
            stroke="var(--color-text-muted)"
          />
          {series.map((line) => (
            <g key={line.label}>
              <polyline
                points={line.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
                fill="none"
                stroke={line.color}
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={line.dashed ? '6 4' : undefined}
              />
              <circle
                cx={x(active)}
                cy={y(line.values[active] ?? 0)}
                r="5"
                fill={line.color}
                stroke="var(--color-surface)"
                strokeWidth="2"
              />
            </g>
          ))}
          <text
            x={left}
            y={height - 6}
            fontSize="12"
            fill="var(--color-text-muted)"
          >
            0
          </text>
          <text
            x={width - right}
            y={height - 6}
            textAnchor="end"
            fontSize="12"
            fill="var(--color-text-muted)"
          >
            {count - 1}
          </text>
        </svg>
      </div>
      <p className="text-center text-[12px] text-[var(--color-text-muted)]">
        {xLabel}
        {': '}
        <bdi dir="ltr" className="tds-font-mono tds-tabular-nums">
          {active}
        </bdi>
      </p>
      <details className="mt-1 text-[13px] text-[var(--color-text-secondary)]">
        <summary className="min-h-11 cursor-pointer py-3">
          {language === 'ar' ? 'عرض البيانات في جدول' : 'Show the data as a table'}
        </summary>
        <div className="max-h-56 overflow-auto rounded-[4px] border border-[var(--color-border)]">
          <table className="w-full border-collapse tds-tabular-nums">
            <thead className="sticky top-0 bg-[var(--color-surface-muted)]">
              <tr>
                <th scope="col" className="p-2 text-start">
                  {xLabel}
                </th>
                {series.map((line) => (
                  <th key={line.label} scope="col" className="p-2 text-start">
                    {line.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: count }, (_, i) => (
                <tr key={i} className="border-t border-[var(--color-divider)]">
                  <td className="p-2">{i}</td>
                  {series.map((line) => (
                    <td key={line.label} className="p-2">
                      {Math.round(line.values[i])}%
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

/** Guess first, then look: the opening beat of the Study 02 and 04 labs. */
export function PredictionForm({
  question,
  value,
  onChange,
  submitLabel,
  onSubmit,
}: {
  question: string;
  value: number;
  onChange: (value: number) => void;
  submitLabel: string;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="space-y-4"
    >
      <LabSlider
        label={question}
        value={value}
        min={0}
        max={100}
        onChange={onChange}
      />
      <button type="submit" className="tds-btn-primary w-full sm:w-auto">
        {submitLabel}
      </button>
    </form>
  );
}
