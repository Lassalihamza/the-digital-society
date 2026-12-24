import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageSquare,
} from 'lucide-react';
import type {
  ActivationStrategy,
  AssortativityMode,
  NetworkTopology,
} from '../../data/exp01Network';
import type { InvestigateCopy } from '../../i18n/investigateCopy';
import type { Language } from '../../types/platform';

export type LecturePresetId = 'random10' | 'hubs10' | 'uniform10';
export type LectureStep = 1 | 2 | 3 | 4;

interface InstructorLectureBarProps {
  language: Language;
  copy: InvestigateCopy['instructor'];
  lectureStep: LectureStep;
  topology: NetworkTopology;
  assortativity: AssortativityMode;
  strategy: ActivationStrategy;
  prevalencePct: number;
  seed: number;
  actualPrevalencePct: number;
  isRealityHidden: boolean;
  pollEstimateInput: string;
  hasRevealedPoll: boolean;
  onSelectLectureStep: (step: LectureStep) => void;
  onApplyPreset: (presetId: LecturePresetId) => void;
  onRevealWithXRay: () => void;
  onPollEstimateChange: (val: string) => void;
  onPollEstimateCommit: () => void;
}

export function InstructorLectureBar({
  language,
  copy,
  lectureStep,
  topology,
  assortativity,
  strategy,
  prevalencePct,
  seed,
  actualPrevalencePct,
  isRealityHidden,
  pollEstimateInput,
  hasRevealedPoll,
  onSelectLectureStep,
  onApplyPreset,
  onRevealWithXRay,
  onPollEstimateChange,
  onPollEstimateCommit,
}: InstructorLectureBarProps) {
  const [promptsOpen, setPromptsOpen] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);

  const isPresetActive = (id: LecturePresetId): boolean => {
    if (seed !== 481 || prevalencePct !== 10 || assortativity !== 'default') {
      return false;
    }
    if (id === 'random10') return topology === 'scale-free' && strategy === 'random';
    if (id === 'hubs10') return topology === 'scale-free' && strategy === 'hubs';
    return topology === 'erdos-renyi' && strategy === 'hubs';
  };

  const parsedEstimate = Math.min(
    100,
    Math.max(0, Math.round(Number(pollEstimateInput) || 0)),
  );
  const gapNumeric = parsedEstimate - actualPrevalencePct;
  const formattedSignedGap = `${gapNumeric > 0 ? '+' : ''}${gapNumeric.toFixed(1)}%`;

  const totalPrompts = copy.prompts.length;
  const PrevIcon = language === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = language === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <section
      aria-label="Instructor Mode Controls"
      className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border-2 border-[var(--color-secondary)] px-3.5 py-2.5 shadow-[var(--shadow-card)] space-y-2"
    >
      {/* Ultra-compact Single-Row Lecture Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* 1. 4-Step Lecture Flow Stepper */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={copy.prevStepAria}
            disabled={lectureStep === 1}
            onClick={() =>
              onSelectLectureStep(Math.max(1, lectureStep - 1) as LectureStep)
            }
            className="w-7 h-8 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-secondary-soft)] disabled:opacity-40 flex items-center justify-center text-[var(--color-text-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <PrevIcon size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center gap-1">
            {copy.steps.map((s) => {
              const active = lectureStep === s.step;
              return (
                <button
                  key={s.step}
                  type="button"
                  aria-current={active ? 'step' : undefined}
                  onClick={() => onSelectLectureStep(s.step)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-[var(--radius-button)] text-[12px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[var(--color-secondary)] text-[var(--color-text-inverted)] border-[var(--color-secondary)]'
                      : 'bg-[var(--color-surface-muted)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:bg-[var(--color-secondary-soft)]'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label={copy.nextStepAria}
            disabled={lectureStep === 4}
            onClick={() =>
              onSelectLectureStep(Math.min(4, lectureStep + 1) as LectureStep)
            }
            className="w-7 h-8 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-secondary-soft)] disabled:opacity-40 flex items-center justify-center text-[var(--color-text-primary)] transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <NextIcon size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* 2. 3 Compact Scenario Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          {copy.presets.map((preset) => {
            const active = isPresetActive(preset.id);
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => onApplyPreset(preset.id)}
                className={`min-h-[32px] px-2.5 py-1 rounded-[var(--radius-button)] text-[12px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[var(--color-secondary)] text-[var(--color-text-inverted)] border-[var(--color-secondary)]'
                    : 'bg-[var(--color-surface)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:bg-[var(--color-secondary-soft)]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* 3. Classroom Poll + Reveal + Prompts Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <label
            htmlFor="instructor-poll-input"
            className="text-[11.5px] font-medium text-[var(--color-text-secondary)] whitespace-nowrap"
          >
            {copy.pollInputLabel}
          </label>
          <input
            id="instructor-poll-input"
            type="number"
            min={0}
            max={100}
            dir="ltr"
            value={pollEstimateInput}
            aria-label={copy.pollInputAriaLabel}
            onChange={(e) => onPollEstimateChange(e.target.value)}
            onBlur={onPollEstimateCommit}
            className="w-16 min-h-[32px] px-2 py-0.5 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-bg-paper)] tds-font-mono tds-tabular-nums text-[13px] font-semibold text-[var(--color-text-primary)]"
          />

          <button
            type="button"
            onClick={onRevealWithXRay}
            className="inline-flex items-center justify-center gap-1.5 min-h-[32px] px-3 py-1 rounded-[var(--radius-button)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverted)] text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Eye size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.revealBtn}</span>
          </button>

          {hasRevealedPoll && !isRealityHidden && (
            <div
              role="status"
              className="inline-flex flex-wrap items-center gap-2.5 min-h-[32px] px-2.5 py-1 rounded-[var(--radius-button)] bg-[var(--color-secondary-soft)] border border-[var(--color-secondary)] text-[12px] font-semibold text-[var(--color-text-primary)]"
            >
              <span>
                {copy.pollResultEstimateLabel}{' '}
                <span dir="ltr" className="tds-font-mono tds-tabular-nums">
                  {parsedEstimate}%
                </span>
              </span>
              <span className="text-[var(--color-secondary)]">
                {copy.pollResultActualLabel}{' '}
                <span dir="ltr" className="tds-font-mono tds-tabular-nums">
                  {actualPrevalencePct.toFixed(0)}%
                </span>
              </span>
              <span className="text-[var(--color-primary)]">
                {copy.pollResultGapLabel}{' '}
                <span dir="ltr" className="tds-font-mono tds-tabular-nums">
                  {formattedSignedGap}
                </span>
              </span>
            </div>
          )}

          <button
            type="button"
            aria-expanded={promptsOpen}
            onClick={() => setPromptsOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 min-h-[32px] px-2.5 py-1 rounded-[var(--radius-button)] border text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              promptsOpen
                ? 'bg-[var(--color-text-primary)] text-[var(--color-text-inverted)] border-[var(--color-text-primary)]'
                : 'bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:bg-[var(--color-secondary-soft)]'
            }`}
          >
            <MessageSquare size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.promptsToggleLabel}</span>
          </button>
        </div>
      </div>

      {/* Compact 1-Line Discussion Prompt Strip (when toggled open) */}
      {promptsOpen && (
        <div className="pt-2 border-t border-[var(--color-divider)] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          <p className="min-w-0 text-[13px] leading-[1.5] font-medium text-[var(--color-text-primary)] whitespace-normal break-words">
            {copy.prompts[promptIndex]}
          </p>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-label={copy.prevPromptAria}
              onClick={() =>
                setPromptIndex((prev) => (prev - 1 + totalPrompts) % totalPrompts)
              }
              className="w-7 h-7 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] flex items-center justify-center text-[var(--color-text-primary)] transition-colors cursor-pointer"
            >
              <PrevIcon size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span
              dir="ltr"
              className="tds-font-mono tds-tabular-nums text-[11px] font-semibold text-[var(--color-text-secondary)] px-0.5"
            >
              {promptIndex + 1}/{totalPrompts}
            </span>
            <button
              type="button"
              aria-label={copy.nextPromptAria}
              onClick={() => setPromptIndex((prev) => (prev + 1) % totalPrompts)}
              className="w-7 h-7 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] flex items-center justify-center text-[var(--color-text-primary)] transition-colors cursor-pointer"
            >
              <NextIcon size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
