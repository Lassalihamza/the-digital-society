import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorBannerProps {
  title: string;
  message: string;
  retryLabel: string;
  onRetry: () => void;
}

export function ErrorBanner({
  title,
  message,
  retryLabel,
  onRetry,
}: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="rounded-[var(--radius-button)] bg-[var(--color-error-banner-bg)] border border-[var(--color-error-banner-border)] text-[var(--color-error)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className="shrink-0 mt-0.5"
        />
        <div>
          <p className="text-[15px] font-semibold leading-[1.4]">{title}</p>
          <p className="tds-type-small mt-1">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 rounded-[var(--radius-button)] border border-[var(--color-error)] bg-[var(--color-surface)] text-[var(--color-error)] text-[14px] font-medium hover:bg-[var(--color-error-banner-bg)] transition-colors cursor-pointer shrink-0"
      >
        <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
        <span>{retryLabel}</span>
      </button>
    </div>
  );
}
