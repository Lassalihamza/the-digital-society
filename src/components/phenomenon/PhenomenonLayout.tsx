import type { ReactNode } from 'react';
import { BookOpen } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import {
  PHENOMENON_REGISTRY,
  getReferencesByPhenomenon,
} from '../../data/references';
import type { PhenomenonPillar } from '../../types/phenomenon';
import type { PlatformRoute } from '../../types/platform';

interface PhenomenonLayoutProps {
  children: ReactNode;
}

const LAB_ROUTES: ReadonlySet<PlatformRoute> = new Set([
  'exp01-discover',
  'exp01-explore',
  'exp01-investigate',
]);

export function PhenomenonLayout({ children }: PhenomenonLayoutProps) {
  const { language, currentRoute, navigate, isInstructorMode } = usePlatform();

  const phenomenon = PHENOMENON_REGISTRY['majority-illusion'];
  const refCount = getReferencesByPhenomenon('majority-illusion').length;
  const isLabRoute = LAB_ROUTES.has(currentRoute);

  // Hide Tier 2 academic bar + sub-stepper in Instructor Mode to maximize projector space
  if (isInstructorMode) {
    return <>{children}</>;
  }

  const activePillar: PhenomenonPillar =
    currentRoute === 'exp01-theory'
      ? 'theory'
      : currentRoute === 'exp01-applied'
        ? 'applied'
        : 'lab';

  const pillars: Array<{
    id: PhenomenonPillar;
    route: PlatformRoute;
    label: string;
  }> =
    language === 'ar'
      ? [
          {
            id: 'theory',
            route: 'exp01-theory',
            label: '01 · التأصيل النظري',
          },
          {
            id: 'lab',
            route: 'exp01-discover',
            label: '02 · المختبر التفاعلي',
          },
          {
            id: 'applied',
            route: 'exp01-applied',
            label: '03 · الدليل التطبيقي',
          },
        ]
      : [
          {
            id: 'theory',
            route: 'exp01-theory',
            label: '01 · Theoretical Framework',
          },
          {
            id: 'lab',
            route: 'exp01-discover',
            label: '02 · Interactive Lab',
          },
          {
            id: 'applied',
            route: 'exp01-applied',
            label: '03 · Applied Guide',
          },
        ];

  const labStages: Array<{ route: PlatformRoute; label: string }> =
    language === 'ar'
      ? [
          { route: 'exp01-discover', label: '01 · اكتشف' },
          { route: 'exp01-explore', label: '02 · جرّب' },
          { route: 'exp01-investigate', label: '03 · حلّل' },
        ]
      : [
          { route: 'exp01-discover', label: '01 · Discover' },
          { route: 'exp01-explore', label: '02 · Explore' },
          { route: 'exp01-investigate', label: '03 · Investigate' },
        ];

  return (
    <div className="w-full max-w-full overflow-x-clip">
      {/* Tier 2 — Phenomenon Academic Pillar Bar */}
      <div className="w-full bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="tds-container py-2 md:py-0 md:min-h-[48px] flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4">
          {/* Phenomenon Title Stamp */}
          <div className="flex items-center justify-between gap-3 min-w-0">
            <div className="flex items-baseline gap-2 min-w-0 truncate">
              <span
                dir="ltr"
                className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0"
              >
                {phenomenon.code}
              </span>
              <span aria-hidden="true" className="text-[var(--color-text-muted)] shrink-0">
                ·
              </span>
              <span className="tds-font-display text-[14px] sm:text-[15px] font-semibold text-[var(--color-text-primary)] truncate">
                {phenomenon.scientificTitle[language]}
              </span>
              {language === 'ar' && (
                <bdi
                  dir="ltr"
                  className="hidden sm:inline tds-font-en-editorial text-[12.5px] font-normal text-[var(--color-text-muted)] shrink-0"
                >
                  Majority Illusion
                </bdi>
              )}
            </div>

            {/* Mobile trailing utility link */}
            <button
              type="button"
              onClick={() =>
                navigate('references', {
                  referencesFilter: { phenomenon: 'majority-illusion' },
                })
              }
              className="md:hidden inline-flex items-center gap-1.5 min-h-[38px] text-[12.5px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer shrink-0 py-1 px-2 rounded-[var(--radius-button)]"
            >
              <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
              <span className="tds-tabular-nums">
                {language === 'ar'
                  ? `المراجع (${refCount})`
                  : `Sources (${refCount})`}
              </span>
            </button>
          </div>

          {/* 3 Academic Pillar Tabs */}
          <nav
            aria-label={
              language === 'ar'
                ? 'ركائز دراسة وهم الأغلبية'
                : 'Majority Illusion study pillars'
            }
            className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-start gap-x-1.5 gap-y-0.5 sm:gap-2 max-w-full border-t md:border-t-0 border-[var(--color-divider)] pt-1 md:pt-0"
          >
            {pillars.map((pillar) => {
              const isActive = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => navigate(pillar.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[40px] md:min-h-[48px] px-2 sm:px-3 text-[12.5px] sm:text-[13px] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer rounded-t-[var(--radius-button)] focus-visible:outline-3 focus-visible:outline-[var(--color-focus)] ${
                    isActive
                      ? 'text-[var(--color-primary)] font-semibold border-[var(--color-primary)]'
                      : 'text-[var(--color-text-secondary)] font-normal border-transparent hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop trailing utility link */}
          <button
            type="button"
            onClick={() =>
              navigate('references', {
                referencesFilter: { phenomenon: 'majority-illusion' },
              })
            }
            className="hidden md:inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer shrink-0 whitespace-nowrap py-1.5 px-2 rounded-[var(--radius-button)]"
          >
            <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
            <span className="tds-tabular-nums">
              {language === 'ar'
                ? `المراجع (${refCount})`
                : `Sources (${refCount})`}
            </span>
          </button>
        </div>
      </div>

      {/* Compact Secondary Sub-Stepper Inside Interactive Lab */}
      {isLabRoute && (
        <div className="w-full bg-[var(--color-surface-muted)] border-b border-[var(--color-border)]">
          <nav
            aria-label={
              language === 'ar'
                ? 'مراحل المختبر التفاعلي'
                : 'Interactive lab stages'
            }
            className="tds-container min-h-[42px] py-0.5 flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 sm:gap-4"
          >
            {labStages.map((stage, index) => {
              const isStageActive = currentRoute === stage.route;
              return (
                <div
                  key={stage.route}
                  className="flex items-center gap-2 sm:gap-4 shrink-0"
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="text-[var(--color-text-muted)] text-[12px]"
                    >
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => navigate(stage.route)}
                    aria-current={isStageActive ? 'step' : undefined}
                    className={`min-h-[40px] px-2 text-[12.5px] sm:text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors rounded-[var(--radius-button)] focus-visible:outline-3 focus-visible:outline-[var(--color-focus)] ${
                      isStageActive
                        ? 'text-[var(--color-primary)] font-semibold'
                        : 'text-[var(--color-text-secondary)] font-normal hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    {stage.label}
                  </button>
                </div>
              );
            })}
          </nav>
        </div>
      )}

      {children}
    </div>
  );
}
