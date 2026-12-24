import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  copied: boolean;
  onCopy: () => void | Promise<void>;
  label: string;
  copiedLabel: string;
}

export function CopyButton({
  copied,
  onCopy,
  label,
  copiedLabel,
}: CopyButtonProps) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${
        copied
          ? 'border-[var(--color-secondary)] bg-[var(--color-secondary)] text-[var(--color-text-inverted)]'
          : 'border-[var(--color-primary)] bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-error-banner-bg)]'
      }`}
    >
      {copied ? (
        <Check size={14} strokeWidth={2} aria-hidden="true" />
      ) : (
        <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
