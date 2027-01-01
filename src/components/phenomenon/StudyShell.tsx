import { useEffect, useRef, type ReactNode } from 'react';
import { BookOpen } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { getReferencesByPhenomenon } from '../../data/references';
import type { ExperimentDefinition } from '../../types/phenomenon';

interface StudyShellProps {
  children: ReactNode;
  experiment: ExperimentDefinition;
}

export function StudyShell({ children, experiment }: StudyShellProps) {
  const { language, currentRoute, navigate, isInstructorMode } = usePlatform();
  const refCount = getReferencesByPhenomenon(experiment.id).length;

  const strip = useRef<HTMLElement>(null);

  // On a phone the strip scrolls sideways; keep the current pillar in view.
  // Waits a frame so the page direction for this language is already applied.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const nav = strip.current;
      const tab = nav?.querySelector('[aria-current="page"]');
      if (!nav || !tab) return;
      const outer = nav.getBoundingClientRect();
      const inner = tab.getBoundingClientRect();
      nav.scrollLeft += inner.left + inner.width / 2 - (outer.left + outer.width / 2);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [currentRoute, language, isInstructorMode]);

  if (isInstructorMode) {
    return <>{children}</>;
  }

  return (
    <div className="w-full max-w-full overflow-x-clip">
      <div className="w-full border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="tds-container flex h-11 min-w-0 items-center gap-2 sm:gap-4">
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <span
              dir="ltr"
              className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)]"
            >
              {experiment.number}
            </span>
            <span aria-hidden="true" className="text-[var(--color-text-muted)]">
              ·
            </span>
            <span className="tds-font-display truncate text-[14px] font-semibold text-[var(--color-text-primary)]">
              {experiment.title[language]}
            </span>
          </div>

          <nav
            ref={strip}
            aria-label={language === 'ar' ? 'أقسام الدراسة' : 'Study sections'}
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {experiment.pillars.map((pillar, index) => {
              const isActive =
                pillar.route === currentRoute ||
                (pillar.id === 'lab' &&
                  experiment.labStages.some(
                    (stage) => stage.route === currentRoute,
                  ));
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => navigate(pillar.route)}
                  aria-current={isActive ? 'page' : undefined}
                  style={
                    isActive
                      ? {
                          color: `var(${experiment.accentToken})`,
                          borderColor: `var(${experiment.accentToken})`,
                        }
                      : undefined
                  }
                  className={`min-h-11 shrink-0 whitespace-nowrap border-b-2 px-2 text-[14px] transition-colors cursor-pointer sm:px-3 ${
                    isActive
                      ? 'border-[var(--color-primary)] font-semibold text-[var(--color-primary)]'
                      : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {experiment.number}.{index + 1} · {pillar.label[language]}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() =>
              navigate('references', {
                referencesFilter: { phenomenon: experiment.id },
              })
            }
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 px-1 text-[14px] font-medium text-[var(--color-secondary)] transition-colors hover:text-[var(--color-primary)]"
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
      {children}
    </div>
  );
}
