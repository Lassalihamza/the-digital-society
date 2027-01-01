import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { EDITORIAL_CHROME_COPY } from '../../i18n/editorialPagesCopy';
import { getExperimentByRoute } from '../../data/experiments';
import { HOMEPAGE_COPY } from '../../i18n/homepageCopy';
import { scrollBehavior } from '../../utils/motion';
import { YouShape } from '../common/Figure';
import { PersonalizeSheet } from '../personalize/PersonalizeSheet';
import type { PlatformRoute } from '../../types/platform';

interface HeaderNavItem {
  id: 'home' | 'studies' | 'references' | 'about';
  route: PlatformRoute;
  label: string;
  targetId?: string;
  isActive: (current: PlatformRoute) => boolean;
}

export function GlobalHeader() {
  const { language, setLanguage, currentRoute, navigate, isInstructorMode } =
    usePlatform();
  const homeHeaderCopy = HOMEPAGE_COPY[language].header;
  const chromeCopy = EDITORIAL_CHROME_COPY[language].header;
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);

  const study = getExperimentByRoute(currentRoute);

  // Labs are tools, not reading, so they have no reading-progress bar.
  const isReadingProgressRoute =
    !study ||
    study.pillars.some(
      (pillar) => pillar.id !== 'lab' && pillar.route === currentRoute,
    );

  useEffect(() => {
    if (!isReadingProgressRoute || typeof window === 'undefined') {
      setScrollProgress(0);
      return;
    }

    let frameId = 0;
    const updateProgress = () => {
      frameId = 0;
      const docEl = document.documentElement;
      const scrollable = docEl.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      setScrollProgress((prev) =>
        Math.abs(prev - ratio) < 0.002 ? prev : ratio,
      );
    };

    const scheduleUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isReadingProgressRoute, currentRoute]);

  const progressUnits = Math.round(scrollProgress * 1000);

  const isProjectorWidth =
    isInstructorMode && currentRoute === 'exp01-investigate';

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMobileMenuOpen]);

  const handleWordmarkClick = () => {
    if (currentRoute !== 'home') {
      navigate('home');
      return;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    }
  };

  const navItems: HeaderNavItem[] = [
    {
      id: 'home',
      route: 'home',
      label: chromeCopy.navItems.home,
      isActive: (route) => route === 'home',
    },
    {
      id: 'studies',
      route: 'home',
      label: chromeCopy.navItems.studies,
      targetId: 'experiments',
      isActive: (route) => Boolean(getExperimentByRoute(route)),
    },
    {
      id: 'references',
      route: 'references',
      label: chromeCopy.navItems.references,
      isActive: (route) => route === 'references',
    },
    {
      id: 'about',
      route: 'about',
      label: chromeCopy.navItems.about,
      isActive: (route) => route === 'about',
    },
  ];

  const studyNavItems = study
    ? study.pillars.flatMap((pillar, index) =>
        pillar.id === 'lab' && study.labStages.length > 0
          ? study.labStages.map((stage) => ({
              route: stage.route,
              label: `${study.number}.${index + 1} · ${stage.label[language]}`,
            }))
          : [
              {
                route: pillar.route,
                label: `${study.number}.${index + 1} · ${pillar.label[language]}`,
              },
            ],
      )
    : [];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-bg-paper)]">
      {/* Main Header Row */}
      <div
        className={`tds-container ${
          isProjectorWidth ? 'tds-container--projector' : ''
        } relative flex h-14 items-center justify-between gap-2 sm:gap-4 md:h-16`}
      >
        {/* Start: Brand Wordmark + Dynamic Subtitle */}
        <button
          type="button"
          onClick={handleWordmarkClick}
          className="group min-w-0 flex-1 cursor-pointer rounded-[var(--radius-button)] py-1 text-start focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] "
        >
          <span className="block truncate tds-font-en-editorial text-[13px] leading-[1.15] tracking-[0.02em] text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-primary)] sm:text-[17px]">
            <bdi dir="ltr">{homeHeaderCopy.wordmark}</bdi>
          </span>
          <span className="mt-0.5 hidden truncate text-[12px] leading-[1.3] text-[var(--color-text-muted)] min-[400px]:block">
            {study
              ? `${study.number} · ${study.title[language]}`
              : chromeCopy.subtitleHomeInfo}
          </span>
        </button>

        {/* Center (Desktop >= 768px): 4 Clean Platform-Level Navigation Items */}
        <nav
          aria-label={chromeCopy.navAriaLabel}
          className="hidden min-w-0 items-center justify-center gap-6 lg:gap-8 md:flex"
        >
          {navItems.map((item) => {
            const isActive = item.isActive(currentRoute);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.route, { targetId: item.targetId })}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-t-[var(--radius-button)] border-b-2 py-2 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] ${
                  isActive
                    ? 'text-[var(--color-primary)] font-semibold border-[var(--color-primary)]'
                    : 'text-[var(--color-text-secondary)] font-normal border-transparent hover:text-[var(--color-text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-1.5 sm:gap-3 md:flex-1">
        {/* The reader's own figure opens the preference sheet */}
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isPersonalizeOpen}
          aria-label={
            language === 'ar'
              ? 'خصّص الألوان والخط وشخصيتك'
              : 'Personalise colours, type and your figure'
          }
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsPersonalizeOpen(true);
          }}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-button)] px-1.5 text-[14px] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
        >
          <span className="flex h-8 w-8 items-end justify-center overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-surface-muted)]">
            <svg viewBox="-15 -36 30 30" className="h-[30px] w-[30px]" aria-hidden="true">
              <YouShape />
            </svg>
          </span>
          <span className="hidden lg:inline">
            {language === 'ar' ? 'خصّص' : 'Make it yours'}
          </span>
        </button>

        {/* End: Persistent AR | EN Language Toggle */}
        <div
          role="group"
          dir="ltr"
          aria-label={homeHeaderCopy.langToggleAriaLabel}
          className="grid h-[36px] w-[76px] shrink-0 grid-cols-2 gap-[2px] rounded-[var(--radius-toggle)] border border-[var(--color-border)] bg-[var(--color-surface)] p-[2px]"
        >
          <button
            type="button"
            onClick={() => setLanguage('ar')}
            aria-pressed={language === 'ar'}
            className={`min-w-[36px] h-full rounded-[var(--radius-badge)] tds-font-mono text-[12px] font-semibold transition-colors cursor-pointer ${
              language === 'ar'
                ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)]'
                : 'bg-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {homeHeaderCopy.arLabel}
          </button>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            aria-pressed={language === 'en'}
            className={`min-w-[36px] h-full rounded-[var(--radius-badge)] tds-font-mono text-[12px] font-semibold transition-colors cursor-pointer ${
              language === 'en'
                ? 'bg-[var(--color-primary)] text-[var(--color-text-inverted)]'
                : 'bg-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {homeHeaderCopy.enLabel}
          </button>
        </div>

        <button
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            isMobileMenuOpen
              ? chromeCopy.menuCloseLabel
              : chromeCopy.menuOpenLabel
          }
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] md:hidden"
        >
          {isMobileMenuOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
        </div>

        {isMobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-56px)] overflow-y-auto border-x border-b border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-[var(--shadow-hover)] md:hidden"
          >
            <nav aria-label={chromeCopy.navAriaLabel} className="grid gap-1">
              {navItems.map((item) => {
                const isActive = item.isActive(currentRoute);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      navigate(item.route, { targetId: item.targetId });
                      setIsMobileMenuOpen(false);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-11 rounded-[var(--radius-button)] px-3 text-start text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] ${
                      isActive
                        ? 'bg-[var(--color-error-banner-bg)] font-semibold text-[var(--color-primary)]'
                        : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-muted)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
            {study && (
              <nav
                aria-label={chromeCopy.studyNavAriaLabel}
                className="mt-3 grid gap-1 border-t border-[var(--color-divider)] pt-3"
              >
                {studyNavItems.map(({ route, label }) => (
                  <button
                    key={route}
                    type="button"
                    onClick={() => {
                      navigate(route);
                      setIsMobileMenuOpen(false);
                    }}
                    aria-current={currentRoute === route ? 'page' : undefined}
                    className="min-h-11 rounded-[var(--radius-button)] px-3 text-start text-[14px] text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-primary)] focus-visible:outline-2 focus-visible:outline-[var(--color-focus)]"
                  >
                    {label}
                  </button>
                ))}
              </nav>
            )}
          </div>
        )}
      </div>

      <PersonalizeSheet
        open={isPersonalizeOpen}
        onClose={() => setIsPersonalizeOpen(false)}
      />

      {isReadingProgressRoute && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2px] pointer-events-none overflow-hidden"
        >
          <svg
            viewBox="0 0 1000 2"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <rect
              x={language === 'ar' ? 1000 - progressUnits : 0}
              y="0"
              width={progressUnits}
              height="2"
              fill="var(--color-primary)"
              fillOpacity="0.75"
            />
          </svg>
        </div>
      )}
    </header>
  );
}
