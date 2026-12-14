import { useEffect, useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { EDITORIAL_CHROME_COPY } from '../../i18n/editorialPagesCopy';
import { HOMEPAGE_COPY } from '../../i18n/homepageCopy';
import type { PlatformRoute } from '../../types/platform';

interface HeaderNavItem {
  id: 'home' | 'phenomenon01' | 'references' | 'about';
  route: PlatformRoute;
  label: string;
  isActive: (current: PlatformRoute) => boolean;
}

export function GlobalHeader() {
  const { language, setLanguage, currentRoute, navigate, isInstructorMode } =
    usePlatform();
  const homeHeaderCopy = HOMEPAGE_COPY[language].header;
  const chromeCopy = EDITORIAL_CHROME_COPY[language].header;
  const [scrollProgress, setScrollProgress] = useState(0);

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
      id: 'phenomenon01',
      route: 'exp01-theory',
      label: chromeCopy.navItems.phenomenon01,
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

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F1E8]/95 backdrop-blur-sm border-b border-[var(--color-border)]">
      {/* Main Header Row */}
      <div
        className={`tds-container ${
          isProjectorWidth ? 'tds-container--projector' : ''
        } h-[64px] md:h-[76px] flex items-center justify-between gap-3 sm:gap-4`}
      >
        {/* Start: Brand Wordmark + Dynamic Subtitle */}
        <button
          type="button"
          onClick={handleWordmarkClick}
          className="text-start group cursor-pointer rounded-[var(--radius-button)] py-1 min-w-0 flex-1 md:flex-initial focus-visible:outline-3 focus-visible:outline-[var(--color-focus)]"
        >
          <span
            dir="ltr"
            className="block tds-font-en-editorial text-[14.5px] sm:text-[18px] leading-[1.15] tracking-[0.02em] text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors truncate"
          >
            {homeHeaderCopy.wordmark}
          </span>
          <span className="block text-[11px] sm:text-[12px] leading-[1.3] text-[var(--color-text-muted)] mt-0.5 truncate">
            {isExperimentRoute
              ? chromeCopy.subtitleExperiment
              : chromeCopy.subtitleHomeInfo}
          </span>
        </button>

        {/* Center (Desktop >= 768px): 4 Clean Platform-Level Navigation Items */}
        <nav
          aria-label={chromeCopy.navAriaLabel}
          className="hidden md:flex items-center justify-center gap-6 lg:gap-8 min-w-0"
        >
          {navItems.map((item) => {
            const isActive = item.isActive(currentRoute);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-[14px] whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors rounded-t-[var(--radius-button)] focus-visible:outline-3 focus-visible:outline-[var(--color-focus)] ${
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
          className="grid grid-cols-2 w-[80px] h-[38px] p-[2px] gap-[2px] rounded-[var(--radius-toggle)] border border-[var(--color-border)] bg-[var(--color-surface)] shrink-0"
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
      </div>

      {/* Mobile (< 768px) Quick-Jump Sub-Bar (Clean Wrap, Zero Clipping at 360px) */}
      <nav
        aria-label={chromeCopy.navAriaLabel}
        className="md:hidden border-t border-[var(--color-divider)] bg-[#F4F1E8]/95"
      >
        <div
          className={`tds-container ${
            isProjectorWidth ? 'tds-container--projector' : ''
          } min-h-[42px] flex flex-wrap items-center justify-center sm:justify-between gap-x-3 gap-y-0.5`}
        >
          {navItems.map((item) => {
            const isActive = item.isActive(currentRoute);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[40px] px-2 text-[12.5px] whitespace-nowrap cursor-pointer border-b-2 transition-colors flex items-center justify-center shrink-0 focus-visible:outline-3 focus-visible:outline-[var(--color-focus)] ${
                  isActive
                    ? 'text-[var(--color-primary)] font-semibold border-[var(--color-primary)]'
                    : 'text-[var(--color-text-secondary)] font-normal border-transparent hover:text-[var(--color-text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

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
