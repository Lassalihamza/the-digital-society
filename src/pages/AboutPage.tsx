import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, Sparkles, User } from 'lucide-react';
import { BidiText } from '../components/common/BidiText';
import { EditorialPageHeader } from '../components/common/EditorialPageHeader';
import { GitHubIcon, LinkedInIcon } from '../components/common/SocialIcons';
import { HeroNetworkIllustration } from '../components/home/HeroNetworkIllustration';
import { usePlatform } from '../context/PlatformContext';
import { HOMEPAGE_COPY } from '../i18n/homepageCopy';
import { EDITORIAL_CHROME_COPY } from '../i18n/editorialPagesCopy';

export function AboutPage() {
  const { language, navigate } = usePlatform();
  const copy = EDITORIAL_CHROME_COPY[language].about;
  const art = HOMEPAGE_COPY[language].hero;
  const isRtl = language === 'ar';
  const StartArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <main id="main-content" tabIndex={-1} className="py-8 sm:py-12 focus:outline-none">
      <div className="tds-container">
        <article className="max-w-[820px] mx-auto rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-10 shadow-[var(--shadow-card)] space-y-8">
          {/* Page Header */}
          <EditorialPageHeader
            kicker={copy.eyebrow}
            title={copy.title}
            subtitle={copy.subtitle}
            isRtl={isRtl}
          />

          <HeroNetworkIllustration
            captionLeft={art.captionLeft}
            captionRight={art.captionRight}
            ariaLabel={art.diagramAriaLabel}
          />

          {/* Section 1: Platform Mission */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
              <Sparkles
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-[var(--color-primary)] shrink-0"
              />
              <h2 className="tds-font-display text-[20px] font-semibold">
                {copy.missionHeading}
              </h2>
            </div>
            <div className="space-y-3 tds-type-body text-[var(--color-text-secondary)]">
              {copy.missionParagraphs.map((paragraph) => (
                <p key={paragraph}>
                  <BidiText text={paragraph} isRtl={isRtl} />
                </p>
              ))}
            </div>
          </section>

          {/* Section 2: About the Creator */}
          <section className="pt-6 border-t border-[var(--color-divider)] space-y-4">
            <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
              <User
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-[var(--color-primary)] shrink-0"
              />
              <h2 className="tds-font-display text-[20px] font-semibold">
                {copy.creatorHeading}
              </h2>
            </div>

            <p className="tds-type-body text-[var(--color-text-secondary)]">
              <BidiText text={copy.creatorBody} isRtl={isRtl} />
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/hamza-lassali"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-[14px] font-medium rounded-[4px] border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] transition-colors"
              >
                <LinkedInIcon size={16} className="shrink-0" />
                <span dir="ltr">{copy.linkedinCta}</span>
                <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
              </a>

              <a
                href="https://github.com/Lassalihamza"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-[14px] font-medium rounded-[4px] border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary-soft)] transition-colors"
              >
                <GitHubIcon size={16} className="shrink-0" />
                <span dir="ltr">{copy.githubCta}</span>
                <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
              </a>
            </div>
          </section>

          {/* Section 3: Academic Grounding */}
          <section className="pt-6 border-t border-[var(--color-divider)] space-y-3">
            <div className="flex items-center gap-2 text-[var(--color-text-primary)]">
              <BookOpen
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-[var(--color-primary)] shrink-0"
              />
              <h2 className="tds-font-display text-[20px] font-semibold">
                {copy.groundingHeading}
              </h2>
            </div>

            <div className="rounded-[var(--radius-button)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] p-4 space-y-2">
              <p
                dir="ltr"
                className="tds-font-en-editorial text-[14px] font-normal leading-[1.6] text-[var(--color-text-primary)] text-start break-words [overflow-wrap:anywhere]"
              >
                {copy.groundingCitation}
              </p>
              <p className="text-[13px] leading-[1.6] text-[var(--color-text-secondary)]">
                {copy.groundingDisclaimer}
              </p>
            </div>
          </section>

          {/* Bottom Navigation Actions */}
          <footer className="pt-6 border-t border-[var(--color-divider)] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('home', { targetId: 'experiments' })}
              className="tds-btn-primary w-full sm:w-auto"
            >
              <span>{copy.startExpCta}</span>
              <StartArrow size={17} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="tds-btn-secondary w-full sm:w-auto"
            >
              {copy.backHomeCta}
            </button>
          </footer>
        </article>
      </div>
    </main>
  );
}
