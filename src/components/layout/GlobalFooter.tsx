import { ExternalLink } from 'lucide-react';
import { BidiText } from '../../components/common/BidiText';
import { GitHubIcon, LinkedInIcon } from '../../components/common/SocialIcons';
import { usePlatform } from '../../context/PlatformContext';
import { EDITORIAL_CHROME_COPY } from '../../i18n/editorialPagesCopy';

export function GlobalFooter() {
  const { language, currentRoute, navigate, isInstructorMode } = usePlatform();

  // Hide global footer in Instructor Mode on InvestigatePage to maximize classroom projector space
  if (isInstructorMode && currentRoute === 'exp01-investigate') {
    return null;
  }

  const copy = EDITORIAL_CHROME_COPY[language].footer;
  const isRtl = language === 'ar';

  return (
    <footer className="w-full max-w-full overflow-x-clip bg-[var(--color-surface-muted)] border-t border-[var(--color-border)] mt-16">
      <div className="tds-container py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Column 1: Brand & Attribution */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-3.5 min-w-0">
            <div
              dir="ltr"
              className="tds-font-en-editorial text-[20px] font-semibold text-[var(--color-text-primary)] text-start"
            >
              {copy.brand}
            </div>
            <p className="text-[14px] leading-[1.65] text-[var(--color-text-secondary)] max-w-[44ch]">
              {copy.mission}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span
                dir="ltr"
                className="inline-block rounded-[var(--radius-badge)] bg-[var(--color-surface)] border border-[var(--color-border)] px-2.5 py-1 tds-font-mono text-[11.5px] font-medium text-[var(--color-text-secondary)]"
              >
                {copy.badge}
              </span>
            </div>

            <div className="pt-2 border-t border-[var(--color-divider)] space-y-2">
              <p className="text-[13.5px] font-medium text-[var(--color-text-primary)]">
                <BidiText text={copy.creatorCredit} isRtl={isRtl} />
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[14px]">
                <a
                  href="https://www.linkedin.com/in/hamza-lassali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[38px] text-[14px] text-[#292A26] hover:text-[#94432E] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] rounded-[4px]"
                >
                  <LinkedInIcon size={16} className="shrink-0" />
                  <span dir="ltr">{copy.linkedinLabel}</span>
                  <ExternalLink
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="text-[#686A62] shrink-0"
                  />
                </a>
                <a
                  href="https://github.com/Lassalihamza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[38px] text-[14px] text-[#292A26] hover:text-[#94432E] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#496878] rounded-[4px]"
                >
                  <GitHubIcon size={16} className="shrink-0" />
                  <span dir="ltr">{copy.githubLabel}</span>
                  <ExternalLink
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="text-[#686A62] shrink-0"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Study 01 Academic Pillars */}
          <div className="space-y-3 min-w-0">
            <h3 className="text-[13px] font-semibold tracking-[0.02em] text-[var(--color-text-primary)]">
              {copy.colExperimentsTitle}
            </h3>
            <ul className="space-y-1.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('exp01-theory')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  <BidiText text={copy.colExperimentsLinks.theory} isRtl={isRtl} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('exp01-discover')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  <BidiText text={copy.colExperimentsLinks.discover} isRtl={isRtl} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('exp01-explore')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  <BidiText text={copy.colExperimentsLinks.explore} isRtl={isRtl} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('exp01-investigate')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  <BidiText text={copy.colExperimentsLinks.investigate} isRtl={isRtl} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('exp01-applied')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  <BidiText text={copy.colExperimentsLinks.applied} isRtl={isRtl} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    navigate('exp01-investigate', { instructorMode: true })
                  }
                  className="text-start font-medium text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  <BidiText text={copy.colExperimentsLinks.instructor} isRtl={isRtl} />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    navigate('references', {
                      referencesFilter: { phenomenon: 'majority-illusion' },
                    })
                  }
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  {copy.colExperimentsLinks.references}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Info */}
          <div className="space-y-3 min-w-0">
            <h3 className="text-[13px] font-semibold tracking-[0.02em] text-[var(--color-text-primary)]">
              {copy.colInfoTitle}
            </h3>
            <ul className="space-y-1.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  {copy.colInfoLinks.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    navigate('exp01-investigate', {
                      targetId: 'methodology-section',
                    })
                  }
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  {copy.colInfoLinks.methodology}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('terms')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  {copy.colInfoLinks.terms}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('privacy')}
                  className="text-start text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer rounded-[var(--radius-button)] py-1"
                >
                  {copy.colInfoLinks.privacy}
                </button>
              </li>
              <li className="pt-2 border-t border-[var(--color-divider)] text-[13px] text-[var(--color-text-muted)]">
                {copy.upcomingLabel}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[var(--color-border)] mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[var(--color-text-muted)]">
          <span>{copy.copyright}</span>
          <span dir="ltr" className="tds-font-mono tds-tabular-nums">
            {copy.bottomMeta}
          </span>
        </div>
      </div>
    </footer>
  );
}
