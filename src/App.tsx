import { useCallback, useState } from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { GlobalHeader } from './components/layout/GlobalHeader';
import { GlobalFooter } from './components/layout/GlobalFooter';
import { StudyShell } from './components/phenomenon/StudyShell';
import { EXPERIMENTS } from './data/experiments';
import { HomePage } from './pages/HomePage';
import { TheoryPage } from './pages/TheoryPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { ExplorePage } from './pages/ExplorePage';
import { InvestigatePage } from './pages/InvestigatePage';
import { AppliedGuidePage } from './pages/AppliedGuidePage';
import { ReferencesPage } from './pages/ReferencesPage';
import { AboutPage } from './pages/AboutPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import type { PageStatus } from './types/platform';

function readInitialPageStatus(): PageStatus {
  if (typeof window === 'undefined') {
    return 'ready';
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const stateParam = params.get('state');
    if (stateParam === 'loading' || stateParam === 'error') {
      return stateParam;
    }
  } catch {
    // Ignore malformed query strings
  }
  return 'ready';
}

function PlatformShell() {
  const { currentRoute, routeRevision, language } = usePlatform();
  const [pageStatus, setPageStatus] = useState<PageStatus>(readInitialPageStatus);

  const handleRetry = useCallback(() => {
    setPageStatus('ready');
    if (typeof window !== 'undefined') {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('state')) {
          url.searchParams.delete('state');
          window.history.replaceState(window.history.state, '', url.toString());
        }
      } catch {
        // Ignore URL update errors
      }
    }
  }, []);

  const renderRouteContent = () => {
    switch (currentRoute) {
      case 'home':
        return <HomePage status={pageStatus} onRetry={handleRetry} />;
      case 'exp01-theory':
        return (
          <StudyShell experiment={EXPERIMENTS['majority-illusion']}>
            <TheoryPage />
          </StudyShell>
        );
      case 'exp01-discover':
        return (
          <StudyShell experiment={EXPERIMENTS['majority-illusion']}>
            <DiscoverPage />
          </StudyShell>
        );
      case 'exp01-explore':
        return (
          <StudyShell experiment={EXPERIMENTS['majority-illusion']}>
            <ExplorePage />
          </StudyShell>
        );
      case 'exp01-investigate':
        return (
          <StudyShell experiment={EXPERIMENTS['majority-illusion']}>
            <InvestigatePage />
          </StudyShell>
        );
      case 'exp01-applied':
        return (
          <StudyShell experiment={EXPERIMENTS['majority-illusion']}>
            <AppliedGuidePage />
          </StudyShell>
        );
      case 'references':
        return <ReferencesPage />;
      case 'about':
        return <AboutPage />;
      case 'terms':
        return <TermsPage />;
      case 'privacy':
        return <PrivacyPage />;
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[var(--color-bg-paper)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:inline-flex focus:items-center focus:min-h-[40px] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[#94432E] focus:text-[#FFFCF6] focus:text-[14px] focus:font-medium focus:outline focus:outline-[3px] focus:outline-[#496878] focus:outline-offset-2"
      >
        {language === 'ar' ? 'انتقل إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <GlobalHeader />

      <div className="flex-1 min-w-0 w-full max-w-full">
        <div key={`${currentRoute}-${routeRevision}`} className="tds-page-enter min-w-0 w-full max-w-full">
          {renderRouteContent()}
        </div>
      </div>

      <GlobalFooter />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PlatformProvider>
        <PlatformShell />
      </PlatformProvider>
    </ErrorBoundary>
  );
}
