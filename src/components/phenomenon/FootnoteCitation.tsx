import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { getReferenceById } from '../../data/references';
import type { PhenomenonId, ReferenceCategory } from '../../types/phenomenon';

interface FootnoteCitationProps {
  refId: string;
  phenomenonId?: PhenomenonId;
}

const CATEGORY_LABELS: Record<
  ReferenceCategory,
  { ar: string; en: string }
> = {
  'communication-theory': {
    ar: 'نظريات الإعلام والاتصال',
    en: 'Media & Communication',
  },
  'network-math': {
    ar: 'الأساس الشبكي',
    en: 'Network Science',
  },
  'digital-public-opinion': {
    ar: 'الرأي العام الرقمي',
    en: 'Digital Public Opinion',
  },
  cognition: {
    ar: 'علم النفس المعرفي والاجتماعي',
    en: 'Cognitive & Social Psychology',
  },
};

async function copyApaWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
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
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }

  return false;
}

export function FootnoteCitation({
  refId,
  phenomenonId = 'majority-illusion',
}: FootnoteCitationProps) {
  const { language, navigate } = usePlatform();
  const [isOpen, setIsOpen] = useState(false);
  const [copiedApa, setCopiedApa] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogTitleId = useId();

  const reference = getReferenceById(refId);

  useEffect(() => {
    if (!copiedApa) return;
    const timer = window.setTimeout(() => setCopiedApa(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedApa]);

  useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!reference) {
    return null;
  }

  const ForwardArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const handleClose = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleCopyApa = async () => {
    const ok = await copyApaWithFallback(reference.apaCitation);
    if (ok) {
      setCopiedApa(true);
    }
  };

  const handleOpenInReferences = () => {
    setIsOpen(false);
    navigate('references', {
      referencesFilter: {
        phenomenon: phenomenonId,
        highlightedRefId: reference.id,
      },
    });
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        dir="ltr"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={
          language === 'ar'
            ? `مرجع علمي رقم ${reference.citationNumber}: ${reference.authors} (${reference.year})`
            : `Citation ${reference.citationNumber}: ${reference.authors} (${reference.year})`
        }
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center justify-center px-1.5 py-0.5 mx-0.5 text-[11px] font-mono font-medium text-[var(--color-primary)] bg-[var(--color-primary-soft)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-inverted)] border border-[var(--color-primary-line)] rounded-[2px] align-super transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
      >
        [{reference.citationNumber}]
      </button>

      {/* Portalled: a <div> may not sit inside the paragraph that cites it. */}
      {isOpen && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-[var(--color-scrim)]/35 backdrop-blur-[1px]"
          onClick={handleClose}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[calc(100vw-1.5rem)] sm:max-w-[460px] max-h-[85dvh] overflow-y-auto overflow-x-hidden rounded-[8px] bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[0_16px_48px_rgba(41,42,38,0.16)] p-4 sm:p-5 space-y-4 text-start"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--color-divider)]">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span
                  dir="ltr"
                  className="inline-flex items-center justify-center px-2 py-0.5 rounded-[2px] bg-[var(--color-primary-soft)] border border-[var(--color-primary-line)] tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)]"
                >
                  [{reference.citationNumber}]
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-[2px] bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[11.5px] font-medium text-[var(--color-text-secondary)]">
                  {CATEGORY_LABELS[reference.category][language]}
                </span>
                <span
                  dir="ltr"
                  className="tds-font-mono tds-tabular-nums text-[12px] font-medium text-[var(--color-text-muted)]"
                >
                  {reference.year}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label={
                  language === 'ar' ? 'إغلاق بطاقة المرجع' : 'Close citation'
                }
                className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-[4px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] transition-colors cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Full APA Citation */}
            <div className="space-y-1.5 min-w-0">
              <div
                id={dialogTitleId}
                className="text-[11.5px] font-semibold text-[var(--color-text-muted)]"
              >
                {language === 'ar' ? 'التوثيق العلمي (APA 7)' : 'APA 7th Citation'}
              </div>
              <p
                dir="ltr"
                className="text-[12.5px] sm:text-[13px] leading-[1.6] text-[var(--color-text-primary)] bg-[var(--color-surface-muted)]/65 border border-[var(--color-border)] rounded-[4px] p-3 break-words [overflow-wrap:anywhere] text-start"
              >
                {reference.apaCitation}
              </p>
            </div>

            {/* Key Finding */}
            <div className="space-y-1">
              <div className="text-[12px] font-semibold text-[var(--color-primary)]">
                {language === 'ar' ? 'خلاصة المصدر' : 'Key Finding'}
              </div>
              <p className="text-[13.5px] leading-[1.7] text-[var(--color-text-primary)]">
                {reference.keyFinding[language]}
              </p>
            </div>

            {/* Research Note */}
            <div className="space-y-1">
              <div className="text-[12px] font-semibold text-[var(--color-secondary)]">
                {language === 'ar' ? 'التوظيف البحثي' : 'Research Note'}
              </div>
              <p className="text-[13px] leading-[1.65] text-[var(--color-text-secondary)]">
                {reference.researchUseNote[language]}
              </p>
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-[var(--color-divider)] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleOpenInReferences}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-[4px] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverted)] text-[12.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
              >
                <span>
                  {language === 'ar'
                    ? 'عرض في قاعدة المصادر'
                    : 'View in References Database'}
                </span>
                <ForwardArrow size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleCopyApa}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-[4px] border text-[12.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)] ${
                  copiedApa
                    ? 'bg-[var(--color-secondary)] border-[var(--color-secondary)] text-[var(--color-text-inverted)]'
                    : 'bg-transparent border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)]'
                }`}
              >
                {copiedApa ? (
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>
                  {copiedApa
                    ? language === 'ar'
                      ? 'تم النسخ'
                      : 'Copied'
                    : language === 'ar'
                      ? 'نسخ التوثيق (APA)'
                      : 'Copy APA'}
                </span>
              </button>

              {reference.doiOrUrl && (
                <a
                  href={reference.doiOrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface-muted)]/60 hover:bg-[var(--color-surface-muted)] text-[var(--color-text-primary)] text-[12.5px] font-medium transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[var(--color-info)]"
                >
                  <span>
                    {language === 'ar'
                      ? 'المصدر الأصلي (DOI)'
                      : 'Original Source (DOI)'}
                  </span>
                  <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
