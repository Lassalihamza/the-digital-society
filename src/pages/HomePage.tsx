import { ArrowLeft, ArrowRight, FlaskConical } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { HOMEPAGE_COPY } from '../i18n/homepageCopy';
import type { PageStatus } from '../types/platform';
import { HeroNetworkIllustration } from '../components/home/HeroNetworkIllustration';
import {
  ActiveExperimentCard,
  UpcomingResearchRoadmap,
} from '../components/home/ExperimentCard';
import { HomepageSkeleton } from '../components/home/HomepageSkeleton';
import { ErrorBanner } from '../components/common/ErrorBanner';
import { BidiText } from '../components/common/BidiText';

interface HomePageProps {
  status: PageStatus;
  onRetry: () => void;
}

export function HomePage({ status, onRetry }: HomePageProps) {
  const { language, navigate } = usePlatform();
  const copy = HOMEPAGE_COPY[language];
  const StartArrow = language === 'ar' ? ArrowLeft : ArrowRight;

  const handleOpenPillar = (
    pillarId: 'theory' | 'lab' | 'applied' | 'references',
  ) => {
    switch (pillarId) {
      case 'theory':
        navigate('exp01-theory');
        break;
      case 'lab':
        navigate('exp01-discover');
        break;
      case 'applied':
        navigate('exp01-applied');
        break;
      case 'references':
        navigate('references', {
          referencesFilter: { phenomenon: 'majority-illusion' },
        });
        break;
    }
  };

  if (status === 'loading') {
    return (
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HomepageSkeleton />
      </main>
    );
  }

  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none">
      {/* Section 02: Hero */}
      <section className="tds-section-pad">
        <div className="tds-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-6 lg:gap-y-7 items-center">
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <p
              dir="ltr"
              className="tds-font-mono text-[12px] font-medium tracking-[0.08em] text-[var(--color-primary)] uppercase text-start"
            >
              {copy.hero.eyebrow}
            </p>
            <p
              dir="ltr"
              className="tds-font-en-editorial text-[20px] sm:text-[24px] text-[var(--color-text-secondary)] mt-2 text-start"
            >
              {copy.hero.brandTitle}
            </p>
            <h1 className="tds-font-display tds-type-h1 text-[var(--color-text-primary)] mt-3">
              {copy.hero.headline}
            </h1>
            <p className="tds-type-body-lg text-[var(--color-text-secondary)] mt-4 max-w-[58ch]">
              {copy.hero.subheadline}
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2">
            <HeroNetworkIllustration
              captionLeft={copy.hero.captionLeft}
              captionRight={copy.hero.captionRight}
              ariaLabel={copy.hero.diagramAriaLabel}
            />
          </div>

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('exp01-theory')}
              className="tds-btn-primary"
            >
              <span>{copy.hero.primaryCta}</span>
              <StartArrow size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('exp01-discover')}
              className="tds-btn-secondary"
            >
              <FlaskConical size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.hero.secondaryCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section 03: Experiments Gallery */}
      <section
        id="experiments"
        className="tds-section-pad border-t border-[var(--color-divider)]"
      >
        <div className="tds-container">
          <div className="mb-6 md:mb-8">
            <h2 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]">
              {copy.gallery.sectionTitle}
            </h2>
            {language === 'ar' && (
              <p
                dir="ltr"
                className="tds-font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-text-muted)] mt-1 text-start"
              >
                {copy.gallery.sectionSubtitle}
              </p>
            )}
          </div>

          {status === 'error' ? (
            <ErrorBanner
              title={copy.error.title}
              message={copy.error.message}
              retryLabel={copy.error.retryLabel}
              onRetry={onRetry}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 items-stretch">
                <ActiveExperimentCard
                  language={language}
                  copy={copy.gallery.exp01}
                  onStart={() => navigate('exp01-theory')}
                  onOpenPillar={handleOpenPillar}
                />
              </div>
              <UpcomingResearchRoadmap
                language={language}
                copy={copy.gallery.exp02}
              />
            </>
          )}
        </div>
      </section>

      {/* Section 04: Three-stage Learning Philosophy */}
      <section
        id="philosophy"
        className="tds-section-pad border-t border-[var(--color-divider)] scroll-mt-[80px]"
      >
        <div className="tds-container">
          <h2 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)] mb-8">
            {copy.philosophy.sectionTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
            {copy.philosophy.stages.map((stage) => (
              <div
                key={stage.number}
                className="pb-6 md:pb-0 border-b md:border-b-0 md:border-e border-[var(--color-divider)] last:border-b-0 last:border-e-0 md:px-6 first:md:ps-0 last:md:pe-0"
              >
                <div
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 tds-font-mono tds-tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)]"
                >
                  <span>{stage.number}</span>
                  <span>/</span>
                  <span>{stage.code}</span>
                </div>
                <h3 className="tds-font-display tds-type-h3 text-[var(--color-text-primary)] mt-2">
                  {stage.title}
                </h3>
                <p className="tds-type-body text-[var(--color-text-secondary)] mt-2">
                  {stage.description.includes('(Instructor Mode)') ? (
                    <>
                      {stage.description.replace('(Instructor Mode)', '').trimEnd()}{' '}
                      <bdi dir="ltr" className="inline-block">
                        (Instructor Mode)
                      </bdi>
                      {stage.description.trimEnd().endsWith('.') ? '.' : ''}
                    </>
                  ) : (
                    stage.description
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Methodology & Educational Scope */}
      <section
        id="methodology"
        className="bg-[var(--color-surface-muted)] border-y border-[var(--color-border)] tds-section-pad scroll-mt-[80px]"
      >
        <div className="tds-container">
          <p
            dir="ltr"
            className="tds-font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-primary)] text-start"
          >
            {copy.methodology.eyebrow}
          </p>
          <h2 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)] mt-2">
            {copy.methodology.title}
          </h2>
          <p className="tds-type-body-lg text-[var(--color-text-secondary)] mt-3 max-w-[65ch]">
            <BidiText text={copy.methodology.body} isRtl={language === 'ar'} />
          </p>
        </div>
      </section>

    </main>
  );
}
