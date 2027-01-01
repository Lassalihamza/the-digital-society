import { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import type { Language } from '../../types/platform';
import type { InvestigateCopy, MetricInfoItem } from '../../i18n/investigateCopy';
import type { InvestigateScientificMetrics } from '../../utils/majorityIllusionMath';
import { MathFormula } from '../common/MathFormula';
import { AnimatedNumber } from '../common/AnimatedNumber';

interface ScientificMetricsColumnProps {
  language: Language;
  copy: InvestigateCopy['metrics'];
  metrics: InvestigateScientificMetrics;
  isInstructorMode: boolean;
  isRealityHidden: boolean;
}

export function ScientificMetricsColumn({
  language,
  copy,
  metrics,
  isInstructorMode,
  isRealityHidden,
}: ScientificMetricsColumnProps) {
  const [openInfoIds, setOpenInfoIds] = useState<Set<MetricInfoItem['id']>>(
    () => new Set(),
  );

  const toggleInfo = (id: MetricInfoItem['id']) => {
    setOpenInfoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const renderMetricValue = (id: MetricInfoItem['id']) => {
    switch (id) {
      case 'prevalence':
        return isRealityHidden ? (
          '؟؟%'
        ) : (
          <AnimatedNumber
            value={metrics.actualPrevalencePct}
            decimals={1}
            suffix="%"
          />
        );
      case 'mir':
        return isRealityHidden ? (
          '؟؟%'
        ) : (
          <AnimatedNumber
            value={metrics.majorityIllusionRatePct}
            decimals={1}
            suffix="%"
          />
        );
      case 'bias':
        return isRealityHidden ? (
          '؟؟%'
        ) : (
          <AnimatedNumber
            value={metrics.localExposureBiasPct}
            decimals={1}
            suffix="%"
            showPlusSign
          />
        );
      case 'paradox':
        return (
          <span>
            <AnimatedNumber value={metrics.meanDegree} decimals={1} /> vs{' '}
            <AnimatedNumber value={metrics.meanNeighborDegree} decimals={1} />
          </span>
        );
    }
  };

  const renderLiveInterpretation = (id: MetricInfoItem['id']) => {
    if (isRealityHidden && id !== 'paradox') {
      return language === 'ar'
        ? 'التفسير الحي مخفي مؤقتاً أثناء تقدير القاعة.'
        : 'Live interpretation hidden during classroom poll.';
    }

    const mir = metrics.majorityIllusionRatePct;
    const leb = metrics.localExposureBiasPct;
    const ratio = metrics.meanNeighborDegree / Math.max(0.1, metrics.meanDegree);

    if (id === 'prevalence') {
      if (language === 'ar') {
        return (
          <>
            حاليّاً،{' '}
            <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
              {metrics.activeCount}
            </bdi>{' '}
            شخصاً فقط من أصل{' '}
            <bdi dir="ltr" className="inline-block tds-font-mono">
              100
            </bdi>{' '}
            يتبنون هذا الرأي فعلياً في المجتمع.
          </>
        );
      }
      return `Currently, only ${metrics.activeCount} out of 100 people actually hold this opinion in the network.`;
    }

    if (id === 'mir') {
      if (mir >= 50) {
        if (language === 'ar') {
          return (
            <>
              وهم أغلبية واسع: أكثر من نصف المجتمع (
              <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
                {mir.toFixed(1)}%
              </bdi>
              ) يظنون أن هذا الرأي هو السائد.
            </>
          );
        }
        return `Widespread illusion: Over half the network (${mir.toFixed(1)}%) sees this view as a local majority.`;
      }
      if (mir >= 15) {
        if (language === 'ar') {
          return (
            <>
              وهم جزئي:{' '}
              <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
                {mir.toFixed(1)}%
              </bdi>{' '}
              من الأفراد يرون أغلبية مؤيدة في دوائرهم رغم قلة المؤيدين.
            </>
          );
        }
        return `Partial illusion: ${mir.toFixed(1)}% of users see a local majority despite low global support.`;
      }
      if (language === 'ar') {
        return (
          <>
            لا يوجد وهم أغلبية يُذكر: أغلب الأفراد (
            <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
              {(100 - mir).toFixed(1)}%
            </bdi>
            ) يرون الرأي كأقلية في دوائرهم.
          </>
        );
      }
      return `Minimal illusion: Most individuals (${(100 - mir).toFixed(1)}%) accurately see this opinion as a minority.`;
    }

    if (id === 'bias') {
      if (leb > 5) {
        if (language === 'ar') {
          return (
            <>
              البنية الشبكية تُضخّم ظهور هذا الرأي بمقدار{' '}
              <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
                +{leb.toFixed(1)}%
              </bdi>{' '}
              فوق حجمه الحقيقي.
            </>
          );
        }
        return `Network structure amplifies this opinion's visibility by +${leb.toFixed(1)}% above its true share.`;
      }
      if (leb < -5) {
        if (language === 'ar') {
          return (
            <>
              البنية الشبكية تُخفي هذا الرأي بمقدار{' '}
              <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
                {leb.toFixed(1)}%
              </bdi>{' '}
              أقل من حجمه الحقيقي.
            </>
          );
        }
        return `Network structure suppresses this opinion's visibility by ${leb.toFixed(1)}% below its true share.`;
      }
      return language === 'ar'
        ? 'التعرض المحلي متوازن ويقارب الانتشار الحقيقي في المجتمع.'
        : 'Local exposure is balanced and closely reflects true global prevalence.';
    }

    if (language === 'ar') {
      return (
        <>
          أصدقاء الفرد يملكون في المتوسط{' '}
          <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
            {metrics.meanNeighborDegree.toFixed(1)}
          </bdi>{' '}
          اتصالاً مقابل{' '}
          <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
            {metrics.meanDegree.toFixed(1)}
          </bdi>{' '}
          للفرد العادي (
          <bdi dir="ltr" className="inline-block tds-font-mono font-semibold">
            {ratio.toFixed(1)}×
          </bdi>
          ).
        </>
      );
    }
    return `A user's friends average ${metrics.meanNeighborDegree.toFixed(1)} connections vs. ${metrics.meanDegree.toFixed(1)} for the user (${ratio.toFixed(1)}×).`;
  };

  const metricFontSizeClass = isInstructorMode
    ? 'text-[30px] sm:text-[34px]'
    : 'text-[24px] sm:text-[26px]';

  const paradoxFontSizeClass = isInstructorMode
    ? 'text-[23px] sm:text-[25px]'
    : 'text-[19px] sm:text-[21px]';

  return (
    <section aria-label={copy.heading} className="h-full flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-[15px] font-semibold text-[var(--color-text-primary)]">
          {copy.heading}
        </h3>
      </div>

      <div className="flex-1 flex flex-col justify-between gap-3">
        {copy.items.map((item) => {
          const isOpen = openInfoIds.has(item.id);
          const isMir = item.id === 'mir';
          const isParadox = item.id === 'paradox';

          return (
            <div
              key={item.id}
              className={`rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-4 shadow-[var(--shadow-card)] ${
                isMir ? 'border-b-2 border-b-[var(--color-primary)]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div
                    className={`text-[13px] leading-[1.35] font-semibold ${
                      isMir
                        ? 'text-[var(--color-primary)]'
                        : 'text-[var(--color-text-primary)]'
                    }`}
                  >
                    {item.titlePrimary}
                  </div>
                  {item.titleEnSub && (
                    <div
                      dir="ltr"
                      className="tds-font-mono text-[11px] leading-[1.3] text-[var(--color-text-muted)] mt-0.5 text-start"
                    >
                      {item.titleEnSub}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={item.infoAriaLabel}
                  title={isOpen ? copy.hideFormulaLabel : copy.showFormulaLabel}
                  onClick={() => toggleInfo(item.id)}
                  className={`w-7 h-7 rounded-[var(--radius-button)] flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]'
                      : 'text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  <HelpCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div
                dir="ltr"
                className={`tds-font-mono tds-tabular-nums font-semibold leading-[1.15] mt-2 text-center ${
                  isParadox ? paradoxFontSizeClass : metricFontSizeClass
                } ${
                  isMir
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-text-primary)]'
                }`}
              >
                {renderMetricValue(item.id)}
              </div>

              {item.subtitle && (
                <p className="text-[11px] leading-[1.4] text-[var(--color-text-muted)] text-center mt-1">
                  {item.subtitle}
                </p>
              )}

              {isOpen && (
                <div className="mt-3 pt-3 border-t border-[var(--color-divider)] space-y-2">
                  <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] px-2.5 py-2 overflow-x-auto flex justify-center">
                    <MathFormula id={item.formulaId} size="sm" />
                  </div>
                  <p className="text-[12px] leading-[1.55] text-[var(--color-text-secondary)]">
                    {item.explanation}
                  </p>
                  <div className="bg-[var(--color-surface-muted)] rounded-[4px] p-2.5 text-[12px] leading-[1.55] text-[var(--color-text-primary)]">
                    {renderLiveInterpretation(item.id)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
