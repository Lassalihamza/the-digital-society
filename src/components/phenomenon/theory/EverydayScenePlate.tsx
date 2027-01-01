import { useState } from 'react';
import { Smartphone, Users } from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import { MAJORITY_ILLUSION_THEORY_COPY } from '../../../data/phenomena/majorityIllusionStory';

type SceneTab = 'screen' | 'reality';

export function EverydayScenePlate() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const copy = MAJORITY_ILLUSION_THEORY_COPY[language].station01;
  const [mobileTab, setMobileTab] = useState<SceneTab>('screen');

  return (
    <section
      aria-labelledby="station-01-heading"
      className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="flex items-start gap-3">
        <span
          dir="ltr"
          className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono text-[12px] font-semibold text-[var(--color-primary)] shrink-0 mt-0.5"
        >
          {copy.index}
        </span>
        <h2
          id="station-01-heading"
          className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
        >
          {copy.title}
        </h2>
      </div>

      {/* Mobile View Switcher (< md) */}
      <div
        role="tablist"
        aria-label={copy.title}
        className="grid grid-cols-2 gap-2 md:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'screen'}
          onClick={() => setMobileTab('screen')}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[4px] border text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
            mobileTab === 'screen'
              ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-text-inverted)]'
              : 'bg-[var(--color-surface-muted)]/75 border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]'
          }`}
        >
          <Smartphone size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{copy.tabScreen}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'reality'}
          onClick={() => setMobileTab('reality')}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[4px] border text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
            mobileTab === 'reality'
              ? 'bg-[var(--color-secondary)] border-[var(--color-secondary)] text-[var(--color-text-inverted)]'
              : 'bg-[var(--color-surface-muted)]/75 border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)]'
          }`}
        >
          <Users size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>{copy.tabReality}</span>
        </button>
      </div>

      {/* Two-Panel Everyday Scene */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Panel A: Phone Screen */}
        <article
          className={`rounded-[6px] bg-[var(--color-surface-muted)]/55 border border-[var(--color-border)] p-4 sm:p-5 flex flex-col items-center space-y-3 ${
            mobileTab === 'screen' ? 'flex' : 'hidden md:flex'
          }`}
        >
          <div className="w-full flex items-center justify-between gap-2 pb-2 border-b border-[var(--color-border)]/80">
            <h3 className="text-[15px] font-semibold text-[var(--color-primary)] inline-flex items-center gap-1.5">
              <Smartphone size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{copy.panelATitle}</span>
            </h3>
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
          </div>

          <div dir="ltr" className="w-full max-w-[280px] mx-auto py-1">
            <svg
              viewBox="0 0 280 200"
              className="w-full h-auto block"
              role="img"
              aria-label={copy.panelATitle}
            >
              {/* Minimalist Phone Frame */}
              <rect
                x="52"
                y="8"
                width="176"
                height="184"
                rx="16"
                fill="var(--color-surface)"
                stroke="var(--color-border)"
                strokeWidth="2"
              />
              {/* Speaker notch */}
              <rect
                x="116"
                y="16"
                width="48"
                height="4"
                rx="2"
                fill="var(--color-border)"
              />
              {/* Feed header */}
              <text
                x="140"
                y="34"
                textAnchor="middle"
                fill="var(--color-text-muted)"
                fontSize="10"
                fontWeight="600"
              >
                {copy.svg.screenHeader}
              </text>
              <line
                x1="66"
                y1="41"
                x2="214"
                y2="41"
                stroke="var(--color-divider)"
                strokeWidth="1"
              />

              {/* Post 1 — Prominent Terracotta */}
              <g transform="translate(66, 48)">
                <rect
                  x="0"
                  y="0"
                  width="148"
                  height="29"
                  rx="4"
                  fill="var(--color-primary-soft)"
                  stroke="var(--color-primary-line)"
                  strokeWidth="1"
                />
                <rect x="0" y="0" width="4" height="29" rx="2" fill="var(--color-ochre)" />
                <circle cx="17" cy="14.5" r="7" fill="var(--color-primary)" />
                <text
                  x="84"
                  y="13"
                  textAnchor="middle"
                  fill="var(--color-text-primary)"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  {copy.svg.leaderLine}
                </text>
                <rect
                  x="32"
                  y="19"
                  width="92"
                  height="3.5"
                  rx="1.75"
                  fill="var(--color-primary-line)"
                />
              </g>

              {/* Post 2 — Reposted Prominent Terracotta */}
              <g transform="translate(66, 83)">
                <rect
                  x="0"
                  y="0"
                  width="148"
                  height="29"
                  rx="4"
                  fill="var(--color-primary-soft)"
                  stroke="var(--color-primary-line)"
                  strokeWidth="1"
                />
                <rect x="0" y="0" width="4" height="29" rx="2" fill="var(--color-ochre)" />
                <circle cx="17" cy="14.5" r="7" fill="var(--color-primary)" />
                <text
                  x="84"
                  y="13"
                  textAnchor="middle"
                  fill="var(--color-text-primary)"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  {copy.svg.repostLine}
                </text>
                <rect
                  x="32"
                  y="19"
                  width="80"
                  height="3.5"
                  rx="1.75"
                  fill="var(--color-primary-line)"
                />
              </g>

              {/* Post 3 — Another Repeated Terracotta */}
              <g transform="translate(66, 118)">
                <rect
                  x="0"
                  y="0"
                  width="148"
                  height="29"
                  rx="4"
                  fill="var(--color-primary-soft)"
                  stroke="var(--color-primary-line)"
                  strokeWidth="1"
                />
                <rect x="0" y="0" width="4" height="29" rx="2" fill="var(--color-ochre)" />
                <circle cx="17" cy="14.5" r="7" fill="var(--color-primary)" />
                <text
                  x="84"
                  y="13"
                  textAnchor="middle"
                  fill="var(--color-text-primary)"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  {copy.svg.leaderLine}
                </text>
                <rect
                  x="32"
                  y="19"
                  width="96"
                  height="3.5"
                  rx="1.75"
                  fill="var(--color-primary-line)"
                />
              </g>

              {/* Post 4 — Quiet Neutral */}
              <g transform="translate(66, 153)">
                <rect
                  x="0"
                  y="0"
                  width="148"
                  height="29"
                  rx="4"
                  fill="var(--color-surface-muted)"
                  stroke="var(--color-border)"
                  strokeWidth="1"
                />
                <circle cx="17" cy="14.5" r="6" fill="var(--viz-inactive-node)" />
                <text
                  x="84"
                  y="13"
                  textAnchor="middle"
                  fill="var(--color-text-secondary)"
                  fontSize="8.5"
                  fontWeight="500"
                >
                  {copy.svg.quietLine}
                </text>
                <rect
                  x="32"
                  y="19"
                  width="70"
                  height="3.5"
                  rx="1.75"
                  fill="var(--color-border)"
                />
              </g>
            </svg>
          </div>

          <p className="text-[14px] font-medium text-[var(--color-text-primary)] text-center">
            {copy.panelACaption}
          </p>
        </article>

        {/* Panel B: Reality Around You */}
        <article
          className={`rounded-[6px] bg-[var(--color-surface-muted)]/55 border border-[var(--color-border)] p-4 sm:p-5 flex flex-col items-center space-y-3 ${
            mobileTab === 'reality' ? 'flex' : 'hidden md:flex'
          }`}
        >
          <div className="w-full flex items-center justify-between gap-2 pb-2 border-b border-[var(--color-border)]/80">
            <h3 className="text-[15px] font-semibold text-[var(--color-secondary)] inline-flex items-center gap-1.5">
              <Users size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{copy.panelBTitle}</span>
            </h3>
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-secondary)]" aria-hidden="true" />
          </div>

          <div dir="ltr" className="w-full max-w-[280px] mx-auto py-1">
            <svg
              viewBox="0 0 280 200"
              className="w-full h-auto block"
              role="img"
              aria-label={copy.panelBTitle}
            >
              {/* Soft Ground Backdrop */}
              <ellipse cx="140" cy="112" rx="122" ry="72" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
              <line x1="34" y1="158" x2="246" y2="158" stroke="var(--color-border)" strokeWidth="1.5" strokeLinecap="round" />

              {/* Back Row Quiet Figures (Neutral) */}
              {[
                { x: 64, y: 74, highlight: false },
                { x: 102, y: 66, highlight: true },
                { x: 140, y: 62, highlight: false },
                { x: 178, y: 66, highlight: false },
                { x: 216, y: 74, highlight: false },
              ].map((person, idx) => (
                <g key={`back-${idx}`} transform={`translate(${person.x}, ${person.y})`}>
                  {person.highlight && (
                    <circle cx="0" cy="10" r="20" fill="var(--color-primary-soft)" stroke="var(--color-ochre)" strokeWidth="1" strokeDasharray="3 2" />
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r="8"
                    fill={person.highlight ? 'var(--color-primary)' : 'var(--viz-inactive-node)'}
                  />
                  <path
                    d="M -13 24 C -13 13, 13 13, 13 24 Z"
                    fill={person.highlight ? 'var(--color-primary)' : 'var(--viz-default-edge)'}
                  />
                </g>
              ))}

              {/* Front Row Quiet Figures (Neutral except one quiet terracotta on right) */}
              {[
                { x: 82, y: 120, highlight: false },
                { x: 120, y: 124, highlight: false },
                { x: 160, y: 124, highlight: false },
                { x: 198, y: 120, highlight: true },
              ].map((person, idx) => (
                <g key={`front-${idx}`} transform={`translate(${person.x}, ${person.y})`}>
                  {person.highlight && (
                    <circle cx="0" cy="10" r="21" fill="var(--color-primary-soft)" stroke="var(--color-ochre)" strokeWidth="1" strokeDasharray="3 2" />
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r="8.5"
                    fill={person.highlight ? 'var(--color-primary)' : 'var(--color-text-muted)'}
                  />
                  <path
                    d="M -14 26 C -14 14, 14 14, 14 26 Z"
                    fill={person.highlight ? 'var(--color-primary)' : 'var(--viz-inactive-node)'}
                  />
                </g>
              ))}

              {/* Subtle Community Label */}
              <text
                x="140"
                y="174"
                textAnchor="middle"
                fill="var(--color-text-secondary)"
                fontSize="10"
                fontWeight="500"
              >
                {copy.svg.societyLabel}
              </text>
            </svg>
          </div>

          <p className="text-[14px] font-medium text-[var(--color-text-primary)] text-center">
            {copy.panelBCaption}
          </p>
        </article>
      </div>

      {/* Calm Bridge Callout */}
      <p
        className={`rounded-[6px] bg-[var(--color-surface-muted)]/80 border border-[var(--color-border)] px-4 py-3 text-[15px] ${
          isRtl ? 'leading-[1.75]' : 'leading-[1.65]'
        } font-medium text-[var(--color-text-primary)] text-center`}
      >
        {copy.bridgeLine}
      </p>
    </section>
  );
}
