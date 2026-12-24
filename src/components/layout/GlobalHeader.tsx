import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { EDITORIAL_CHROME_COPY } from '../../i18n/editorialPagesCopy';
import { HOMEPAGE_COPY } from '../../i18n/homepageCopy';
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

  const isExperimentRoute =
    currentRoute === 'exp01-theory' ||
    currentRoute === 'exp01-discover' ||
    currentRoute === 'exp01-explore' ||
    currentRoute === 'exp01-investigate' ||
    currentRoute === 'exp01-applied';

  const isReadingProgressRoute =
    currentRoute === 'home' ||
    currentRoute === 'exp01-theory' ||
    currentRoute === 'exp01-applied' ||
    currentRoute === 'references' ||
    currentRoute === 'about' ||
    currentRoute === 'terms' ||
    currentRoute === 'privacy';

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
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
      isActive: (route) => route.startsWith('exp01-'),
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

  const studyNavItems: Array<{ route: PlatformRoute; label: string }> = [
    {
      route: 'exp01-theory',
      label: language === 'ar' ? '01 · التأصيل النظري' : '01 · Theoretical Framework',
    },
    {
      route: 'exp01-discover',
      label: language === 'ar' ? '02.1 · اكتشف' : '02.1 · Discover',
    },
    {
      route: 'exp01-explore',
      label: language === 'ar' ? '02.2 · جرّب' : '02.2 · Explore',
    },
    {
      route: 'exp01-investigate',
      label: language === 'ar' ? '02.3 · حلّل' : '02.3 · Investigate',
    },
    {
      route: 'exp01-applied',
      label: language === 'ar' ? '03 · الدليل التطبيقي' : '03 · Applied Guide',
    },
  ];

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
          className="group min-w-0 flex-1 cursor-pointer rounded-[var(--radius-button)] py-1 text-start focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] md:flex-initial"
        >
          <span className="block truncate tds-font-en-editorial text-[13px] leading-[1.15] tracking-[0.02em] text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-primary)] sm:text-[17px]">
            <bdi dir="ltr">{homeHeaderCopy.wordmark}</bdi>
          </span>
          <span className="mt-0.5 hidden truncate text-[12px] leading-[1.3] text-[var(--color-text-muted)] min-[400px]:block">
            {isExperimentRoute
              ? chromeCopy.subtitleExperiment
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
            {isExperimentRoute && (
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
