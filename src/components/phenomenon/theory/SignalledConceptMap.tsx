import { useState, type KeyboardEvent } from 'react';
import { usePlatform } from '../../../context/PlatformContext';
import {
  CONCEPT_PINS,
  MAJORITY_ILLUSION_THEORY_COPY,
  type ConceptPinId,
} from '../../../data/phenomena/majorityIllusionStory';
import { FootnoteCitation } from '../FootnoteCitation';

export function SignalledConceptMap() {
  const { language } = usePlatform();
  const isRtl = language === 'ar';
  const copy = MAJORITY_ILLUSION_THEORY_COPY[language].station02;
  const [activePinId, setActivePinId] = useState<ConceptPinId>('opinion-leaders');

  const activePin =
    CONCEPT_PINS.find((pin) => pin.id === activePinId) ?? CONCEPT_PINS[0];

  const handleSvgKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    pinId: ConceptPinId,
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActivePinId(pinId);
    }
  };

  return (
    <section
      aria-labelledby="station-02-heading"
      className="rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Station Header */}
      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <span
            dir="ltr"
            className="inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-[4px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] tds-font-mono text-[12px] font-semibold text-[var(--color-primary)] shrink-0 mt-0.5"
          >
            {copy.index}
          </span>
          <h2
            id="station-02-heading"
            className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]"
          >
            {copy.title}
          </h2>
        </div>
        <p
          className={`text-[14.5px] sm:text-[15px] text-[var(--color-text-secondary)] max-w-[65ch] ${
            isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
          }`}
        >
          {copy.subtitle}
        </p>
      </div>

      {/* Signalled Observation Plate */}
      <div className="rounded-[6px] bg-[var(--color-surface-muted)]/60 border border-[var(--color-border)] p-3 sm:p-5 space-y-4">
        <div dir="ltr" className="w-full overflow-hidden">
          <svg
            viewBox="0 0 640 250"
            className="w-full h-auto block"
            role="img"
            aria-label={copy.title}
          >
            {/* Soft Connecting Paths */}
            <path
              d="M 162 108 C 195 108, 206 118, 238 118"
              fill="none"
              stroke={
                activePinId === 'opinion-leaders' || activePinId === 'immediate-env'
                  ? 'var(--color-primary)'
                  : 'var(--color-border)'
              }
              strokeWidth="2"
              strokeDasharray="5 4"
              className="transition-colors duration-300"
            />
            <path
              d="M 162 146 C 198 146, 208 134, 238 134"
              fill="none"
              stroke={
                activePinId === 'opinion-leaders' || activePinId === 'immediate-env'
                  ? 'var(--color-primary)'
                  : 'var(--color-border)'
              }
              strokeWidth="2"
              strokeDasharray="5 4"
              className="transition-colors duration-300"
            />
            <path
              d="M 404 114 C 430 114, 442 84, 474 84"
              fill="none"
              stroke={activePinId === 'climate-gap' ? 'var(--color-ochre)' : 'var(--color-border)'}
              strokeWidth="2"
              strokeDasharray="5 4"
              className="transition-colors duration-300"
            />

            {/* ZONE 1: Opinion Leaders */}
            <g
              className={`transition-opacity duration-300 ${
                activePinId === 'opinion-leaders' ? 'opacity-100' : 'opacity-45'
              }`}
            >
              <rect
                x="20"
                y="24"
                width="164"
                height="182"
                rx="8"
                fill="var(--color-surface)"
                stroke={
                  activePinId === 'opinion-leaders' ? 'var(--color-primary)' : 'var(--color-border)'
                }
                strokeWidth={activePinId === 'opinion-leaders' ? '2' : '1.25'}
              />

              {/* Broadcast Arcs */}
              <path
                d="M 134 90 A 26 26 0 0 1 134 128"
                fill="none"
                stroke="var(--color-ochre)"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M 146 80 A 38 38 0 0 1 146 138"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                strokeLinecap="round"
              />

              {/* Speaker 1 (Larger Terracotta) */}
              <g transform="translate(88, 76)">
                <circle cx="0" cy="0" r="14" fill="var(--color-primary)" />
                <path
                  d="M -22 36 C -22 18, 22 18, 22 36 Z"
                  fill="var(--color-primary)"
                />
              </g>

              {/* Speaker 2 (Larger Terracotta) */}
              <g transform="translate(96, 146)">
                <circle cx="0" cy="0" r="12.5" fill="var(--color-primary)" />
                <path
                  d="M -20 32 C -20 16, 20 16, 20 32 Z"
                  fill="var(--color-primary)"
                />
              </g>

              <text
                x="102"
                y="228"
                textAnchor="middle"
                fill={
                  activePinId === 'opinion-leaders' ? 'var(--color-primary)' : 'var(--color-text-secondary)'
                }
                fontSize="12"
                fontWeight="600"
              >
                {copy.svg.zone1Label}
              </text>
            </g>

            {/* Interactive Pin 1 */}
            <g
              role="button"
              tabIndex={0}
              aria-label={CONCEPT_PINS[0].shortLabel[language]}
              onClick={() => setActivePinId('opinion-leaders')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'opinion-leaders')}
              className="cursor-pointer focus:outline-none"
              transform="translate(38, 42)"
            >
              <circle
                cx="0"
                cy="0"
                r="15"
                fill={activePinId === 'opinion-leaders' ? 'var(--color-primary)' : 'var(--color-surface)'}
                stroke="var(--color-primary)"
                strokeWidth="2"
              />
              <text
                x="0"
                y="4.5"
                textAnchor="middle"
                fill={activePinId === 'opinion-leaders' ? 'var(--color-text-inverted)' : 'var(--color-primary)'}
                fontSize="13"
                fontWeight="700"
              >
                1
              </text>
            </g>

            {/* ZONE 2: Immediate Communicative Environment (Feed Window) */}
            <g
              className={`transition-opacity duration-300 ${
                activePinId === 'immediate-env' ? 'opacity-100' : 'opacity-45'
              }`}
            >
              <rect
                x="236"
                y="24"
                width="170"
                height="182"
                rx="8"
                fill="var(--color-surface)"
                stroke={
                  activePinId === 'immediate-env' ? 'var(--color-secondary)' : 'var(--color-border)'
                }
                strokeWidth={activePinId === 'immediate-env' ? '2' : '1.25'}
              />

              {/* Framed Feed Window inside Zone 2 */}
              <rect
                x="256"
                y="48"
                width="130"
                height="72"
                rx="6"
                fill="var(--color-surface-muted)"
                stroke="var(--color-border)"
                strokeWidth="1.25"
              />
              <rect x="266" y="58" width="110" height="14" rx="3" fill="var(--color-primary-soft)" stroke="var(--color-primary-line)" strokeWidth="1" />
              <circle cx="276" cy="65" r="4" fill="var(--color-primary)" />
              <rect x="285" y="63" width="76" height="4" rx="2" fill="var(--color-primary)" opacity="0.65" />

              <rect x="266" y="77" width="110" height="14" rx="3" fill="var(--color-primary-soft)" stroke="var(--color-primary-line)" strokeWidth="1" />
              <circle cx="276" cy="84" r="4" fill="var(--color-primary)" />
              <rect x="285" y="82" width="66" height="4" rx="2" fill="var(--color-primary)" opacity="0.65" />

              <rect x="266" y="96" width="110" height="14" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />
              <circle cx="276" cy="103" r="4" fill="var(--viz-inactive-node)" />
              <rect x="285" y="101" width="54" height="4" rx="2" fill="var(--color-border)" />

              {/* Ordinary Observer */}
              <g transform="translate(321, 152)">
                <circle cx="0" cy="0" r="11" fill="var(--color-secondary)" />
                <path
                  d="M -18 30 C -18 15, 18 15, 18 30 Z"
                  fill="var(--color-secondary)"
                />
              </g>

              <text
                x="321"
                y="228"
                textAnchor="middle"
                fill={activePinId === 'immediate-env' ? 'var(--color-secondary)' : 'var(--color-text-secondary)'}
                fontSize="12"
                fontWeight="600"
              >
                {copy.svg.zone2Label}
              </text>
            </g>

            {/* Interactive Pin 2 */}
            <g
              role="button"
              tabIndex={0}
              aria-label={CONCEPT_PINS[1].shortLabel[language]}
              onClick={() => setActivePinId('immediate-env')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'immediate-env')}
              className="cursor-pointer focus:outline-none"
              transform="translate(254, 42)"
            >
              <circle
                cx="0"
                cy="0"
                r="15"
                fill={activePinId === 'immediate-env' ? 'var(--color-secondary)' : 'var(--color-surface)'}
                stroke="var(--color-secondary)"
                strokeWidth="2"
              />
              <text
                x="0"
                y="4.5"
                textAnchor="middle"
                fill={activePinId === 'immediate-env' ? 'var(--color-text-inverted)' : 'var(--color-secondary)'}
                fontSize="13"
                fontWeight="700"
              >
                2
              </text>
            </g>

            {/* ZONE 3: Opinion Climate Gap */}
            <g
              className={`transition-opacity duration-300 ${
                activePinId === 'climate-gap' ? 'opacity-100' : 'opacity-45'
              }`}
            >
              <rect
                x="456"
                y="24"
                width="164"
                height="182"
                rx="8"
                fill="var(--color-surface)"
                stroke={activePinId === 'climate-gap' ? 'var(--color-ochre)' : 'var(--color-border)'}
                strokeWidth={activePinId === 'climate-gap' ? '2' : '1.25'}
              />

              {/* Perceived Consensus Cloud (Ochre) */}
              <rect
                x="474"
                y="54"
                width="128"
                height="52"
                rx="16"
                fill="var(--color-primary-soft)"
                stroke="var(--color-ochre)"
                strokeWidth="1.5"
              />
              <circle cx="514" cy="70" r="4.5" fill="var(--color-primary)" />
              <circle cx="538" cy="70" r="4.5" fill="var(--color-primary)" />
              <circle cx="562" cy="70" r="4.5" fill="var(--color-primary)" />
              <text
                x="538"
                y="93"
                textAnchor="middle"
                fill="var(--color-text-primary)"
                fontSize="10"
                fontWeight="600"
              >
                {copy.svg.consensusCloud}
              </text>

              {/* Divider */}
              <line
                x1="478"
                y1="122"
                x2="598"
                y2="122"
                stroke="var(--color-divider)"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />

              {/* Actual Quiet Community Silhouettes */}
              {[492, 515, 538, 561, 584].map((cx, idx) => (
                <g key={cx} transform={`translate(${cx}, 154)`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="6.5"
                    fill={idx === 2 ? 'var(--color-primary)' : 'var(--viz-default-edge)'}
                  />
                  <path
                    d="M -9 22 C -9 11, 9 11, 9 22 Z"
                    fill={idx === 2 ? 'var(--color-primary)' : 'var(--color-border)'}
                  />
                </g>
              ))}

              <text
                x="538"
                y="228"
                textAnchor="middle"
                fill={activePinId === 'climate-gap' ? 'var(--color-primary)' : 'var(--color-text-secondary)'}
                fontSize="12"
                fontWeight="600"
              >
                {copy.svg.zone3Label}
              </text>
            </g>

            {/* Interactive Pin 3 */}
            <g
              role="button"
              tabIndex={0}
              aria-label={CONCEPT_PINS[2].shortLabel[language]}
              onClick={() => setActivePinId('climate-gap')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'climate-gap')}
              className="cursor-pointer focus:outline-none"
              transform="translate(474, 42)"
            >
              <circle
                cx="0"
                cy="0"
                r="15"
                fill={activePinId === 'climate-gap' ? 'var(--color-ochre)' : 'var(--color-surface)'}
                stroke="var(--color-ochre)"
                strokeWidth="2"
              />
              <text
                x="0"
                y="4.5"
                textAnchor="middle"
                fill={activePinId === 'climate-gap' ? 'var(--color-text-inverted)' : 'var(--color-ochre)'}
                fontSize="13"
                fontWeight="700"
              >
                3
              </text>
            </g>
          </svg>
        </div>

        {/* Synced Tactile Pin Switcher Pills (Mobile & Keyboard Friendly) */}
        <div
          role="tablist"
          aria-label={copy.title}
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {CONCEPT_PINS.map((pin) => {
            const selected = pin.id === activePin.id;
            return (
              <button
                key={pin.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActivePinId(pin.id)}
                className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded-[4px] border text-[13.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
                  selected
                    ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-text-inverted)]'
                    : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)]'
                }`}
              >
                <span aria-hidden="true">{pin.pinSymbol}</span>
                <span>{pin.shortLabel[language]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Uncluttered Concept Spotlight Card */}
      <article
        aria-live="polite"
        className="rounded-[6px] bg-[var(--color-surface)] border border-[var(--color-border)] border-s-[3px] border-s-[var(--color-primary)] p-4 sm:p-5 space-y-3"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[var(--color-divider)]">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[var(--color-primary)] font-semibold" aria-hidden="true">
              {activePin.pinSymbol}
            </span>
            <h3 className="tds-font-display text-[19px] sm:text-[21px] font-semibold text-[var(--color-text-primary)]">
              {isRtl ? activePin.termAr : activePin.termEn}
            </h3>
            {isRtl && (
              <bdi
                dir="ltr"
                className="inline-block tds-font-en-editorial text-[15px] text-[var(--color-text-secondary)]"
              >
                ({activePin.termEn})
              </bdi>
            )}
          </div>

          <div className="flex items-center gap-1">
            {activePin.referenceIds.map((refId) => (
              <FootnoteCitation
                key={refId}
                refId={refId}
                phenomenonId="majority-illusion"
              />
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="text-[12px] font-semibold text-[var(--color-secondary)] mb-1">
              {copy.meaningLabel}
            </div>
            <p
              className={`text-[15px] text-[var(--color-text-primary)] max-w-[65ch] ${
                isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
              }`}
            >
              {activePin.meaning[language]}
            </p>
          </div>

          <div className="rounded-[4px] bg-[var(--color-surface-muted)]/60 border border-[var(--color-divider)] p-3">
            <div className="text-[12px] font-semibold text-[var(--color-primary)] mb-1">
              {copy.exampleLabel}
            </div>
            <p
              className={`text-[14.5px] text-[var(--color-text-primary)] max-w-[65ch] ${
                isRtl ? 'leading-[1.8]' : 'leading-[1.65]'
              }`}
            >
              {activePin.everydayExample[language]}
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
