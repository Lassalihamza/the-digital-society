import { usePlatform } from '../../context/PlatformContext';
import type { ExperimentDefinition } from '../../types/phenomenon';

interface LabStageStepperProps {
  experiment: ExperimentDefinition;
}

export function LabStageStepper({ experiment }: LabStageStepperProps) {
  const { language, currentRoute, navigate, isInstructorMode } = usePlatform();
  if (isInstructorMode) return null;

  return (
    <nav
      aria-label={language === 'ar' ? 'مراحل المختبر التفاعلي' : 'Interactive lab stages'}
      className="flex min-w-0 items-center gap-1 overflow-x-auto border-b border-[var(--color-divider)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {experiment.labStages.map((stage, index) => {
        const isActive = currentRoute === stage.route;
        return (
          <button
            key={stage.route}
            type="button"
            onClick={() => navigate(stage.route)}
            aria-current={isActive ? 'step' : undefined}
            style={
              isActive
                ? {
                    borderColor: `var(${experiment.accentToken})`,
                  }
                : undefined
            }
            className={`min-h-11 shrink-0 border-b-2 px-3 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-focus)] ${
              isActive
                ? 'border-[var(--color-primary)] font-semibold text-[var(--color-text-primary)]'
                : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]'
            }`}
          >
            <span
              dir="ltr"
              className="me-1.5 tds-font-mono tds-tabular-nums text-[12px] text-[var(--color-primary)]"
            >
              0{index + 1}
            </span>
            {stage.label[language]}
          </button>
        );
      })}
    </nav>
  );
}
