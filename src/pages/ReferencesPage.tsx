import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  ACADEMIC_REFERENCES,
  PHENOMENON_REGISTRY,
} from '../data/references';
import type { PhenomenonId, ReferenceCategory } from '../types/phenomenon';

const CATEGORY_LABELS: Record<
  ReferenceCategory,
  { ar: string; en: string }
> = {
  'communication-theory': {
    ar: 'نظريات الإعلام والاتصال',
    en: 'Media & Communication',
  },
  'network-math': {
    ar: 'رياضيات الشبكات',
    en: 'Network Science',
  },
  'digital-public-opinion': {
    ar: 'الرأي العام الرقمي',
    en: 'Digital Public Opinion',
  },
};

const CATEGORY_FILTERS: ReadonlyArray<{
  id: ReferenceCategory | 'all';
  label: { ar: string; en: string };
}> = [
  { id: 'all', label: { ar: 'الكل', en: 'All' } },
  {
    id: 'communication-theory',
    label: CATEGORY_LABELS['communication-theory'],
  },
  { id: 'network-math', label: CATEGORY_LABELS['network-math'] },
  {
    id: 'digital-public-opinion',
    label: CATEGORY_LABELS['digital-public-opinion'],
  },
];

const PHENOMENON_FILTERS: ReadonlyArray<{
  id: PhenomenonId | 'all';
  label: { ar: string; en: string };
}> = [
  { id: 'all', label: { ar: 'جميع الظواهر', en: 'All Phenomena' } },
  {
    id: 'majority-illusion',
    label: { ar: '01 · وهم الأغلبية', en: '01 · Majority Illusion' },
  },
  {
    id: 'spiral-of-silence',
    label: { ar: '02 · لولب الصمت', en: '02 · Spiral of Silence' },
  },
];

async function copyApaTextWithFallback(text: string): Promise<boolean> {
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

export function ReferencesPage() {
  const { language, navigate, referencesFilter, setReferencesFilter } =
    usePlatform();
  const isRtl = language === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    ReferenceCategory | 'all'
  >('all');
  const [copiedRefId, setCopiedRefId] = useState<string | null>(null);

  const selectedPhenomenon: PhenomenonId | 'all' =
    referencesFilter.phenomenon ?? 'all';
  const highlightedRefId = referencesFilter.highlightedRefId;

  useEffect(() => {
    if (!copiedRefId) return;
    const timer = window.setTimeout(() => setCopiedRefId(null), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedRefId]);

  useEffect(() => {
    if (!highlightedRefId || typeof document === 'undefined') {
      return;
    }
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`ref-${highlightedRefId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [highlightedRefId]);

  const filteredReferences = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ACADEMIC_REFERENCES.filter((ref) => {
      if (
        selectedPhenomenon !== 'all' &&
        !ref.phenomena.includes(selectedPhenomenon)
      ) {
        return false;
      }

      if (selectedCategory !== 'all' && ref.category !== selectedCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = [
        ref.authors,
        String(ref.year),
        ref.title,
        ref.journalOrPublisher,
        ref.apaCitation,
        ref.keyFinding.ar,
        ref.keyFinding.en,
        ref.researchUseNote.ar,
        ref.researchUseNote.en,
        CATEGORY_LABELS[ref.category].ar,
        CATEGORY_LABELS[ref.category].en,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [searchQuery, selectedCategory, selectedPhenomenon]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'all' ||
    selectedPhenomenon !== 'all' ||
    Boolean(highlightedRefId);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setReferencesFilter({});
  };

  const handleSelectPhenomenon = (phenomId: PhenomenonId | 'all') => {
    setReferencesFilter({
      phenomenon: phenomId === 'all' ? undefined : phenomId,
      highlightedRefId: undefined,
    });
  };

  const handleSelectCategory = (categoryId: ReferenceCategory | 'all') => {
    setSelectedCategory(categoryId);
    if (highlightedRefId) {
      setReferencesFilter({
        phenomenon: referencesFilter.phenomenon,
        highlightedRefId: undefined,
      });
    }
  };

  const handleCopyApa = async (refId: string, apaText: string) => {
    const ok = await copyApaTextWithFallback(apaText);
    if (ok) {
      setCopiedRefId(refId);
    }
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full max-w-full overflow-x-clip py-8 sm:py-12 focus:outline-none"
    >
      <div className="tds-container">
        <div className="max-w-[960px] mx-auto space-y-6">
          {/* Editorial Masthead */}
          <header className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-8 shadow-[var(--shadow-card)] space-y-3">
            <p
              dir="ltr"
              className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] uppercase text-start"
            >
              PLATFORM ARCHIVE · ACADEMIC BIBLIOGRAPHY
            </p>
            <h1 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]">
              {isRtl
                ? 'قاعدة المصادر والمراجع العلمية'
                : 'Academic References Database'}
            </h1>
            <p className="tds-type-body-lg text-[var(--color-text-secondary)] max-w-[66ch]">
              {isRtl
                ? 'السجل المركزي الموحّد للمصادر المحكّمة والنظريات المؤسِّسة التي تستند إليها الدراسات والنماذج التفاعلية في منصة THE DIGITAL SOCIETY.'
                : 'Verified archival bibliography of peer-reviewed papers and foundational texts grounding every study and simulation on THE DIGITAL SOCIETY.'}
            </p>
          </header>

          {/* Search & Dual-Filter Toolbar */}
          <section
            aria-label={
              isRtl
                ? 'البحث وتصفية المراجع العلمية'
                : 'Search and filter academic references'
            }
            className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 sm:p-5 shadow-[var(--shadow-card)] space-y-4"
          >
            {/* Live Search Input */}
            <div className="relative">
              <label htmlFor="references-search-input" className="sr-only">
                {isRtl
                  ? 'ابحث في المراجع بالمؤلف أو العنوان أو السنة أو النتيجة'
                  : 'Search references by author, title, year, or finding'}
              </label>
              <Search
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 text-[var(--color-text-muted)]"
              />
              <input
                id="references-search-input"
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  if (highlightedRefId) {
                    setReferencesFilter({
                      phenomenon: referencesFilter.phenomenon,
                      highlightedRefId: undefined,
                    });
                  }
                }}
                placeholder={
                  isRtl
                    ? 'ابحث باسم الباحث، السنة، العنوان، أو الخلاصة العلمية (مثل: Lerman أو Noelle أو 2016)...'
                    : 'Search by author, year, title, journal, or key finding (e.g., Lerman, Noelle, 2016)...'
                }
                className="w-full min-h-[44px] ps-10 pe-11 py-2.5 rounded-[4px] bg-[#FFFCF6] border border-[var(--color-border)] text-[14px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isRtl ? 'مسح نص البحث' : 'Clear search query'}
                  className="absolute top-1/2 -translate-y-1/2 end-1.5 w-9 h-9 min-w-[36px] min-h-[36px] rounded-[4px] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)] transition-colors cursor-pointer"
                >
                  <X size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Dual Filter Rows */}
            <div className="space-y-3 pt-1">
              {/* Row 1: Discipline Category Pills */}
              <div className="space-y-1.5">
                <div className="text-[12px] font-semibold text-[var(--color-text-muted)]">
                  {isRtl ? 'التصنيف المعرفي' : 'Discipline'}
                </div>
                <div
                  role="group"
                  aria-label={
                    isRtl
                      ? 'تصفية المراجع حسب التخصص'
                      : 'Filter references by discipline'
                  }
                  className="flex flex-wrap items-center gap-2"
                >
                  {CATEGORY_FILTERS.map((cat) => {
                    const isSelected = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-[4px] border text-[12.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                          isSelected
                            ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--color-text-inverted)] font-semibold'
                            : 'bg-[var(--color-bg-paper)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)]'
                        }`}
                      >
                        {cat.label[language]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 2: Phenomenon Filter Pills */}
              <div className="space-y-1.5">
                <div className="text-[12px] font-semibold text-[var(--color-text-muted)]">
                  {isRtl ? 'الدراسة المرتبطة' : 'Linked Study'}
                </div>
                <div
                  role="group"
                  aria-label={
                    isRtl
                      ? 'تصفية المراجع حسب الظاهرة'
                      : 'Filter references by phenomenon'
                  }
                  className="flex flex-wrap items-center gap-2"
                >
                  {PHENOMENON_FILTERS.map((phenom) => {
                    const isSelected = selectedPhenomenon === phenom.id;
                    return (
                      <button
                        key={phenom.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectPhenomenon(phenom.id)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-[4px] border text-[12.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                          isSelected
                            ? 'bg-[var(--color-secondary)] border-[var(--color-secondary)] text-[var(--color-text-inverted)] font-semibold'
                            : 'bg-[var(--color-bg-paper)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)]'
                        }`}
                      >
                        {phenom.label[language]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Results Counter & Reset */}
            <div className="pt-3 border-t border-[var(--color-divider)] flex flex-wrap items-center justify-between gap-2">
              <p
                aria-live="polite"
                className="text-[12.5px] text-[var(--color-text-secondary)]"
              >
                {isRtl ? (
                  <>
                    عرض{' '}
                    <bdi
                      dir="ltr"
                      className="inline-block tds-font-mono tds-tabular-nums font-semibold text-[var(--color-primary)]"
                    >
                      {filteredReferences.length}
                    </bdi>{' '}
                    من أصل{' '}
                    <bdi
                      dir="ltr"
                      className="inline-block tds-font-mono tds-tabular-nums font-semibold text-[var(--color-text-primary)]"
                    >
                      {ACADEMIC_REFERENCES.length}
                    </bdi>{' '}
                    مراجع
                  </>
                ) : (
                  <>
                    Showing{' '}
                    <span className="tds-font-mono tds-tabular-nums font-semibold text-[var(--color-primary)]">
                      {filteredReferences.length}
                    </span>{' '}
                    of{' '}
                    <span className="tds-font-mono tds-tabular-nums font-semibold text-[var(--color-text-primary)]">
                      {ACADEMIC_REFERENCES.length}
                    </span>{' '}
                    references
                  </>
                )}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-secondary-soft)] text-[12.5px] font-medium text-[var(--color-text-primary)] transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {isRtl ? 'إعادة ضبط التصفية' : 'Reset Filters'}
                  </span>
                </button>
              )}
            </div>
          </section>

          {/* Reference Cards List OR Empty State */}
          {filteredReferences.length === 0 ? (
            <section
              role="status"
              aria-live="polite"
              className="rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-8 text-center shadow-[var(--shadow-card)] space-y-4"
            >
              <BookOpen
                size={24}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mx-auto text-[var(--color-text-muted)]"
              />
              <div className="space-y-1.5 max-w-[46ch] mx-auto">
                <h2 className="tds-font-display text-[19px] font-semibold text-[var(--color-text-primary)]">
                  {isRtl
                    ? 'لم تُعثر على مراجع مطابقة'
                    : 'No matching references found'}
                </h2>
                <p className="tds-type-small text-[var(--color-text-secondary)]">
                  {isRtl
                    ? 'جرّب تعديل كلمات البحث أو إعادة ضبط المرشحات لعرض السجل المرجعي الكامل.'
                    : 'Try adjusting your search query or resetting active discipline and study filters.'}
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="tds-btn-secondary min-h-[44px]"
                >
                  <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {isRtl
                      ? `عرض جميع المراجع (${ACADEMIC_REFERENCES.length})`
                      : `Show all references (${ACADEMIC_REFERENCES.length})`}
                  </span>
                </button>
              </div>
            </section>
          ) : (
            <section
              aria-label={
                isRtl
                  ? 'قائمة المراجع العلمية'
                  : 'Academic references list'
              }
              className="space-y-4"
            >
              {filteredReferences.map((ref) => {
                const isHighlighted = highlightedRefId === ref.id;
                const isCopied = copiedRefId === ref.id;
                const hasMajorityIllusion =
                  ref.phenomena.includes('majority-illusion');

                return (
                  <article
                    key={ref.id}
                    id={`ref-${ref.id}`}
                    className={`scroll-mt-32 rounded-[var(--radius-card)] bg-[var(--color-surface)] border p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-4 transition-colors ${
                      isHighlighted
                        ? 'border-[#94432E] ring-2 ring-[#94432E]/20'
                        : 'border-[var(--color-border)]'
                    }`}
                  >
                    {/* Highlighted Footnote Banner */}
                    {isHighlighted && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D9B7AC]">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#F5E7E2] border border-[#D9B7AC] text-[12px] font-semibold text-[#94432E]">
                          {isRtl
                            ? 'المرجع المحدد من الهامش'
                            : 'Referenced from footnote'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setReferencesFilter({
                              phenomenon: referencesFilter.phenomenon,
                              highlightedRefId: undefined,
                            })
                          }
                          className="text-[12px] font-medium text-[var(--color-text-muted)] hover:text-[var(--color-primary)] cursor-pointer py-1 px-1.5 rounded-[4px]"
                        >
                          {isRtl ? 'إلغاء التمييز' : 'Clear highlight'}
                        </button>
                      </div>
                    )}

                    {/* Top Metadata Row: Citation Badge + Category Pill + Phenomenon Tag(s) + Year */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          dir="ltr"
                          className="inline-flex items-center justify-center px-2 py-0.5 rounded-[2px] bg-[#F5E7E2] border border-[#D9B7AC] tds-font-mono tds-tabular-nums font-semibold text-[#94432E]"
                        >
                          [{ref.citationNumber}]
                        </span>

                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-[2px] bg-[#EAE5DA] border border-[#D5CEC0] text-[11.5px] font-medium text-[#5D6058]">
                          {CATEGORY_LABELS[ref.category][language]}
                        </span>

                        <span
                          dir="ltr"
                          className="tds-font-mono tds-tabular-nums text-[12px] font-medium text-[var(--color-text-muted)]"
                        >
                          {ref.year}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {ref.phenomena.map((phenomId) => {
                          const meta = PHENOMENON_REGISTRY[phenomId];
                          return (
                            <span
                              key={phenomId}
                              className={`inline-flex items-center px-2 py-0.5 rounded-[2px] border text-[11.5px] font-medium ${
                                phenomId === 'majority-illusion'
                                  ? 'bg-[#E2E8DA]/75 border-[#5E6C52]/35 text-[#5E6C52]'
                                  : 'bg-[#EAE5DA] border-[#D5CEC0] text-[#686A62]'
                              }`}
                            >
                              {meta.code} · {meta.scientificTitle[language]}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Title & Authors */}
                    <div className="space-y-1">
                      <h2
                        dir="ltr"
                        className="tds-font-en-editorial text-[18px] sm:text-[20px] font-semibold leading-[1.35] text-[var(--color-text-primary)] text-start break-words"
                      >
                        {ref.title}
                      </h2>
                      <p
                        dir="ltr"
                        className="text-[13.5px] text-[var(--color-text-secondary)] text-start break-words"
                      >
                        {ref.authors} ({ref.year}) — {ref.journalOrPublisher}
                      </p>
                    </div>

                    {/* Archival APA 7th Citation Block */}
                    <div className="rounded-[4px] bg-[#F4F1E8] border border-[#D5CEC0] border-s-2 border-s-[#94432E] p-3.5">
                      <div className="text-[11px] font-semibold text-[var(--color-text-muted)] mb-1">
                        {isRtl
                          ? 'التوثيق المعياري (APA 7)'
                          : 'Archival APA 7th Citation'}
                      </div>
                      <p
                        dir="ltr"
                        className="tds-font-mono text-[12px] leading-[1.65] text-[var(--color-text-primary)] break-words [overflow-wrap:anywhere] text-start"
                      >
                        {ref.apaCitation}
                      </p>
                    </div>

                    {/* 2-Column Key Finding & Research Use Note */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--color-divider)]">
                      <div className="space-y-1">
                        <div className="text-[12px] font-semibold text-[var(--color-primary)]">
                          {isRtl ? 'النتيجة المحورية' : 'Key Finding'}
                        </div>
                        <p className="tds-type-small text-[var(--color-text-primary)] leading-[1.7]">
                          {ref.keyFinding[language]}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[12px] font-semibold text-[var(--color-secondary)]">
                          {isRtl
                            ? 'التوظيف في المختبر والبحث'
                            : 'Lab & Research Application'}
                        </div>
                        <p className="tds-type-small text-[var(--color-text-secondary)] leading-[1.7]">
                          {ref.researchUseNote[language]}
                        </p>
                      </div>
                    </div>

                    {/* Card Action Bar */}
                    <div className="pt-3 border-t border-[var(--color-divider)] flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyApa(ref.id, ref.apaCitation)}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[4px] border text-[12.5px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] ${
                            isCopied
                              ? 'bg-[#5E6C52] border-[#5E6C52] text-[#FFFCF6]'
                              : 'bg-transparent border-[#5E6C52] text-[#5E6C52] hover:bg-[#E2E8DA]'
                          }`}
                        >
                          {isCopied ? (
                            <Check size={14} strokeWidth={2} aria-hidden="true" />
                          ) : (
                            <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                          )}
                          <span>
                            {isCopied
                              ? isRtl
                                ? 'تم النسخ ✓'
                                : 'Copied ✓'
                              : isRtl
                                ? 'نسخ توثيق APA'
                                : 'Copy APA'}
                          </span>
                        </button>

                        {ref.doiOrUrl && (
                          <a
                            href={ref.doiOrUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-[4px] border border-[#D5CEC0] bg-[#EAE5DA]/60 hover:bg-[#EAE5DA] text-[#292A26] text-[12.5px] font-medium transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878]"
                          >
                            <span>
                              {isRtl
                                ? 'المصدر الأصلي (DOI)'
                                : 'Original Source (DOI)'}
                            </span>
                            <ExternalLink
                              size={13}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>

                      {hasMajorityIllusion && (
                        <button
                          type="button"
                          onClick={() => navigate('exp01-theory')}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-2 py-1 text-[12.5px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] underline underline-offset-4 cursor-pointer rounded-[4px]"
                        >
                          <span>
                            {isRtl
                              ? 'العودة إلى التأصيل النظري'
                              : 'Back to Theory'}
                          </span>
                          <ForwardArrow
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </section>
          )}

          {/* Bottom Navigation Strip */}
          <footer className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('exp01-theory')}
              className="tds-btn-primary w-full sm:w-auto"
            >
              <span>
                {isRtl
                  ? 'افتح دراسة وهم الأغلبية'
                  : 'Open Majority Illusion Study'}
              </span>
              <ForwardArrow size={17} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="tds-btn-secondary w-full sm:w-auto"
            >
              <span>{isRtl ? 'العودة للرئيسية' : 'Back to Home'}</span>
            </button>
          </footer>
        </div>
      </div>
    </main>
  );
}
