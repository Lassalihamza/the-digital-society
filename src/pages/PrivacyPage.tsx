import { ShieldCheck } from 'lucide-react';
import { BidiText } from '../components/common/BidiText';
import { usePlatform } from '../context/PlatformContext';
import { EDITORIAL_CHROME_COPY } from '../i18n/editorialPagesCopy';

export function PrivacyPage() {
  const { language, navigate } = usePlatform();
  const copy = EDITORIAL_CHROME_COPY[language].privacy;
  const isRtl = language === 'ar';

  return (
    <main id="main-content" tabIndex={-1} className="py-8 sm:py-12 focus:outline-none">
      <div className="tds-container">
        <article className="max-w-[820px] mx-auto rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-10 shadow-[var(--shadow-card)] space-y-8">
          <header className="space-y-2 pb-6 border-b border-[var(--color-divider)]">
            <div className="flex items-center gap-2">
              <ShieldCheck
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-[var(--color-secondary)] shrink-0"
              />
              <p
                dir="ltr"
                className="tds-font-mono text-[12px] font-semibold tracking-[0.06em] text-[var(--color-primary)] uppercase text-start"
              >
                {copy.eyebrow}
              </p>
            </div>
            <h1 className="tds-font-display tds-type-h2 text-[var(--color-text-primary)]">
              {copy.title}
            </h1>
            <p className="tds-type-body-lg text-[var(--color-text-secondary)]">
              {copy.subtitle}
            </p>
          </header>

          <div className="space-y-6">
            {copy.sections.map((section) => (
              <section
                key={section.number}
                className="pb-6 border-b border-[var(--color-divider)] last:border-b-0 last:pb-0 space-y-2"
              >
                <div className="flex items-baseline gap-2.5">
                  <span
                    dir="ltr"
                    className="tds-font-mono tds-tabular-nums text-[12px] font-semibold text-[var(--color-primary)] shrink-0"
                  >
                    {section.number}
                  </span>
                  <h2 className="tds-font-display text-[19px] font-semibold text-[var(--color-text-primary)]">
                    {section.heading}
                  </h2>
                </div>
                <p className="tds-type-body text-[var(--color-text-secondary)]">
                  <BidiText text={section.body} isRtl={isRtl} />
                </p>
              </section>
            ))}
          </div>

          <footer className="pt-6 border-t border-[var(--color-divider)] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="tds-btn-primary w-full sm:w-auto"
            >
              {copy.backHomeCta}
            </button>
            <button
              type="button"
              onClick={() => navigate('terms')}
              className="tds-btn-secondary w-full sm:w-auto"
            >
              {copy.goTermsCta}
            </button>
          </footer>
        </article>
      </div>
    </main>
  );
}
