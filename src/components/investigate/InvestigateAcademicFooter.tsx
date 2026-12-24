import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Hourglass,
  Lightbulb,
} from 'lucide-react';
import type { InvestigateCopy } from '../../i18n/investigateCopy';
import { MathFormula } from '../common/MathFormula';

interface InvestigateAcademicFooterProps {
  copy: InvestigateCopy['academic'];
  seedFormatted: string;
  onBuildShareUrl: () => string;
  onExportCsv: () => void;
  onNavigateHome: () => void;
}

async function copyTextWithIframeFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand textarea fallback
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) return true;
    } catch {
      return false;
    }
  }

  return false;
}

export function InvestigateAcademicFooter({
  copy,
  seedFormatted,
  onBuildShareUrl,
  onExportCsv,
  onNavigateHome,
}: InvestigateAcademicFooterProps) {
  const [formulasOpen, setFormulasOpen] = useState(false);
  const [copiedState, setCopiedState] = useState(false);
  const [fallbackShareUrl, setFallbackShareUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedState) return;
    const timer = window.setTimeout(() => setCopiedState(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedState]);

  const handleCopyLink = async () => {
    const shareUrl = onBuildShareUrl();
    if (!shareUrl) return;

    if (typeof window !== 'undefined' && window.history?.replaceState) {
      try {
        window.history.replaceState(null, '', shareUrl);
      } catch {
        // Ignore cross-origin/sandbox history restrictions
      }
    }

    const copied = await copyTextWithIframeFallback(shareUrl);
    if (copied) {
      setCopiedState(true);
      setFallbackShareUrl(null);
    } else {
      setFallbackShareUrl(shareUrl);
    }
  };

  return (
    <div className="space-y-6">
      {/* Row 1: Methodology & References (5 cols) + Beyond the Graph (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Card 1: Methodology & References + Reproducible Export Bar (Tool E) */}
        <section
          id="methodology-section"
          aria-label={copy.methodologyHeading}
          className="lg:col-span-5 scroll-mt-[88px] rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
              <BookOpen
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-[var(--color-primary)] shrink-0"
              />
              <h3 className="text-[16px] font-semibold">
                {copy.methodologyHeading}
              </h3>
            </div>

            <p className="text-[13px] leading-[1.65] text-[var(--color-text-secondary)] max-w-[65ch]">
              {copy.methodologyBody}{' '}
              <bdi
                dir="ltr"
                className="tds-font-mono text-[12px] text-[var(--color-text-primary)]"
              >
                (SEED-{seedFormatted})
              </bdi>
            </p>

            <div className="pt-2 border-t border-[var(--color-divider)] space-y-1">
              <div className="text-[12px] font-medium text-[var(--color-text-muted)]">
                {copy.citationLabel}
              </div>
              <p
                dir="ltr"
                className="tds-font-en-editorial text-[13px] font-normal leading-[1.55] text-[var(--color-text-primary)] text-start break-words [overflow-wrap:anywhere]"
              >
                {copy.citationText}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Tool E Actions + Formula Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[var(--radius-button)] border text-[12px] font-medium transition-colors cursor-pointer ${
                  copiedState
                    ? 'bg-[var(--color-secondary)] text-[var(--color-text-inverted)] border-[var(--color-secondary)]'
                    : 'bg-[var(--color-surface)] text-[var(--color-primary)] border-[var(--color-primary)] hover:bg-[var(--color-error-banner-bg)]'
                }`}
              >
                {copiedState ? (
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>
                  {copiedState ? copy.copiedLinkBtn : copy.copyLinkBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={onExportCsv}
                className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[var(--radius-button)] border border-[var(--color-secondary)] bg-[var(--color-surface)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] text-[12px] font-medium transition-colors cursor-pointer"
              >
                <Download size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{copy.exportCsvBtn}</span>
              </button>

              <button
                type="button"
                aria-expanded={formulasOpen}
                onClick={() => setFormulasOpen((prev) => !prev)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] hover:bg-[var(--color-secondary-soft)] text-[12px] font-medium transition-colors cursor-pointer"
              >
                <span>
                  {formulasOpen
                    ? copy.toggleFormulasHide
                    : copy.toggleFormulasShow}
                </span>
                {formulasOpen ? (
                  <ChevronUp size={15} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>

            {fallbackShareUrl && (
              <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-2.5 space-y-1">
                <div className="text-[11px] font-medium text-[var(--color-text-secondary)]">
                  {copy.copyFallbackLabel}
                </div>
                <input
                  type="text"
                  readOnly
                  dir="ltr"
                  value={fallbackShareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full px-2 py-1 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-bg-paper)] tds-font-mono text-[11px] text-[var(--color-text-primary)]"
                />
              </div>
            )}

            {formulasOpen && (
              <div
                dir="ltr"
                className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-3.5 space-y-3 text-start"
              >
                {copy.formulaItems.map((item) => (
                  <div
                    key={item.name}
                    className="border-b border-[var(--color-divider)] last:border-b-0 pb-2.5 last:pb-0 space-y-1.5"
                  >
                    <div className="text-[11.5px] font-semibold text-[var(--color-text-secondary)]">
                      {item.name}
                    </div>
                    <div className="overflow-x-auto py-0.5">
                      <MathFormula id={item.formulaId} size="md" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Band 2: Beyond the Graph + Scientific Boundary Table (BiDi-safe) */}
        <section
          aria-label={copy.beyondHeading}
          className="lg:col-span-7 rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-5 space-y-4"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
              <Lightbulb
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-[var(--color-primary)] shrink-0"
              />
              <h3 className="text-[16px] font-semibold">{copy.beyondHeading}</h3>
            </div>

            <p className="text-[13px] leading-[1.65] text-[var(--color-text-secondary)] max-w-[65ch]">
              {copy.beyondBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-[var(--radius-button)] bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
            <div className="p-4 border-b md:border-b-0 md:border-e border-[var(--color-divider)] space-y-2">
              <h4 className="text-[13px] font-semibold text-[var(--color-secondary)]">
                {copy.tableComputesTitle}
              </h4>
              <ul className="space-y-2 text-[12.5px] leading-[1.55] text-[var(--color-text-primary)] list-disc ps-4">
                {copy.tableComputesItems.map((item) => (
                  <li key={item.text}>
                    <span>{item.text}</span>
                    {item.ltrSuffix && (
                      <>
                        {' '}
                        <bdi
                          dir="ltr"
                          className="tds-font-mono text-[11px] text-[var(--color-text-muted)]"
                        >
                          ({item.ltrSuffix})
                        </bdi>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 space-y-2">
              <h4 className="text-[13px] font-semibold text-[var(--color-primary)]">
                {copy.tableNotProveTitle}
              </h4>
              <ul className="space-y-2 text-[12.5px] leading-[1.55] text-[var(--color-text-secondary)] list-disc ps-4">
                {copy.tableNotProveItems.map((item) => (
                  <li key={item.text}>
                    <span>{item.text}</span>
                    {item.ltrSuffix && (
                      <>
                        {' '}
                        <bdi
                          dir="ltr"
                          className="tds-font-mono text-[11px] text-[var(--color-text-muted)]"
                        >
                          ({item.ltrSuffix})
                        </bdi>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Row 2: Next Experiment Teaser Footer */}
      <footer className="rounded-[var(--radius-card)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[13px] sm:text-[14px] font-medium text-[var(--color-text-primary)] text-center sm:text-start">
          <Hourglass
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-[var(--color-text-muted)] shrink-0"
          />
          <span>{copy.nextExperimentText}</span>
        </div>

        <button
          type="button"
          onClick={onNavigateHome}
          className="text-[13px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] underline-offset-4 hover:underline transition-colors cursor-pointer shrink-0 py-1 px-2 rounded-[var(--radius-button)]"
        >
          {copy.backHomeBtn}
        </button>
      </footer>
    </div>
  );
}
