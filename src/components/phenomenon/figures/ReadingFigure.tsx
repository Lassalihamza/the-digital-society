import { useEffect, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { usePlatform } from '../../../context/PlatformContext';
import { useNotebook } from '../../../context/NotebookContext';

interface ReadingFigureProps {
  /** Stable id, `<study>/<figure>`: stored in the reader's notebook. */
  id: string;
  title: string;
  /** What to do, in one sentence. */
  prompt: string;
  /** Where the numbers or wording come from. */
  source?: string;
  /** Turns true once the reader has seen what the figure has to show. */
  done: boolean;
  children: ReactNode;
}

/** Frame for the figures inside a chapter. Runs edge to edge on phones. */
export function ReadingFigure({
  id,
  title,
  prompt,
  source,
  done,
  children,
}: ReadingFigureProps) {
  const { language } = usePlatform();
  const { played, markPlayed } = useNotebook();
  const wasPlayed = played.includes(id);

  useEffect(() => {
    if (done) markPlayed(id);
  }, [done, id, markPlayed]);

  return (
    <figure className="-mx-4 my-7 border-y border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-6 sm:mx-0 sm:rounded-[8px] sm:border-x sm:px-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="tds-font-display text-[20px] leading-[1.45] text-[var(--color-text-primary)] sm:text-[22px]">
          {title}
        </h3>
        {wasPlayed && (
          <span className="tds-pop mt-1 inline-flex shrink-0 items-center gap-1 text-[13px] text-[var(--color-success)]">
            <Check size={15} aria-hidden="true" />
            {language === 'ar' ? 'جرّبتها' : 'Tried'}
          </span>
        )}
      </div>
      <p className="mt-1 text-[15px] leading-[1.65] text-[var(--color-text-secondary)]">
        {prompt}
      </p>
      <div className="mt-5">{children}</div>
      {source && (
        <figcaption className="mt-4 text-[13px] leading-[1.6] text-[var(--color-text-muted)]">
          {source}
        </figcaption>
      )}
    </figure>
  );
}

/** The line a figure says back to the reader. Announced when it changes. */
export function Verdict({ children }: { children: ReactNode }) {
  return (
    <p
      role="status"
      className="mt-4 min-h-[3.3em] border-s-[3px] border-[var(--color-primary)] ps-3.5 text-[15px] leading-[1.65] text-[var(--color-text-primary)]"
    >
      {children}
    </p>
  );
}

/** A labelled share, drawn on a common 0–100 scale so bars can be compared. */
export function ShareBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  const shown = Math.round(value);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[14px]">
        <span className="text-[var(--color-text-secondary)]">{label}</span>
        <bdi dir="ltr" className="tds-font-mono tds-tabular-nums text-[17px] font-semibold text-[var(--color-text-primary)]">
          {shown}%
        </bdi>
      </div>
      <div className="mt-1 h-3 overflow-hidden rounded-[3px] bg-[var(--color-surface-muted)]">
        <div
          className="h-full rounded-e-[3px] transition-[width] duration-300 ease-out"
          style={{ width: `${shown}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export const CHOICE_CLASS =
  'min-h-12 cursor-pointer rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg-paper)] px-3.5 py-2 text-[15px] font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] active:scale-[0.97] hover:border-[var(--color-text-muted)] aria-pressed:border-[var(--color-primary)] aria-pressed:bg-[var(--color-primary-soft)] aria-pressed:text-[var(--color-primary)] disabled:cursor-default disabled:opacity-60';
