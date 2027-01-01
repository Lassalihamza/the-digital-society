import { Suspense, lazy, useCallback, useState, type ReactNode } from 'react';
import { NotebookProvider } from './context/NotebookContext';
import { PreferencesProvider } from './context/PreferencesContext';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { GlobalHeader } from './components/layout/GlobalHeader';
import { GlobalFooter } from './components/layout/GlobalFooter';
import { StudyShell } from './components/phenomenon/StudyShell';
import { getExperimentByRoute, getPillarRoute } from './data/experiments';
import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { ExplorePage } from './pages/ExplorePage';
import { InvestigatePage } from './pages/InvestigatePage';
import { AboutPage } from './pages/AboutPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import type { PageStatus } from './types/platform';

// Long-form chapters and the Study 02-04 labs load when they are opened.
const TheoryPage = lazy(() =>
  import('./pages/TheoryPage').then((m) => ({ default: m.TheoryPage })),
);
const AppliedGuidePage = lazy(() =>
  import('./pages/AppliedGuidePage').then((m) => ({
    default: m.AppliedGuidePage,
  })),
);
const ReferencesPage = lazy(() =>
  import('./pages/ReferencesPage').then((m) => ({ default: m.ReferencesPage })),
);
const SpiralLabPage = lazy(() =>
  import('./pages/SpiralLabPage').then((m) => ({ default: m.SpiralLabPage })),
);
const TruthLabPage = lazy(() =>
  import('./pages/TruthLabPage').then((m) => ({ default: m.TruthLabPage })),
);
const CurationLabPage = lazy(() =>
  import('./pages/CurationLabPage').then((m) => ({
    default: m.CurationLabPage,
  })),
);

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

  const renderRouteContent = (): ReactNode => {
    switch (currentRoute) {
      case 'home':
        return <HomePage status={pageStatus} onRetry={handleRetry} />;
      case 'references':
        return <ReferencesPage />;
      case 'about':
        return <AboutPage />;
      case 'terms':
        return <TermsPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'exp01-discover':
        return <DiscoverPage />;
      case 'exp01-explore':
        return <ExplorePage />;
      case 'exp01-investigate':
        return <InvestigatePage />;
      case 'exp02-lab':
        return <SpiralLabPage />;
      case 'exp03-lab':
        return <TruthLabPage />;
      case 'exp04-lab':
        return <CurationLabPage />;
      default: {
        // Only theory and applied routes are left, one pair per study.
        const study = getExperimentByRoute(currentRoute);
        if (!study) return null;
        return currentRoute === getPillarRoute(study, 'theory') ? (
          <TheoryPage phenomenonId={study.id} />
        ) : (
          <AppliedGuidePage phenomenonId={study.id} />
        );
      }
    }
  };

  const experiment = getExperimentByRoute(currentRoute);
  const page = (
    <Suspense
      fallback={
        <div role="status" className="tds-container min-h-screen py-10 text-[15px] text-[var(--color-text-muted)]">
          {language === 'ar' ? 'جارٍ فتح الصفحة…' : 'Opening the page…'}
        </div>
      }
    >
      {renderRouteContent()}
    </Suspense>
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[var(--color-bg-paper)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:inline-flex focus:items-center focus:min-h-[40px] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[var(--color-primary)] focus:text-[var(--color-text-inverted)] focus:text-[14px] focus:font-medium focus:outline focus:outline-[3px] focus:outline-[var(--color-info)] focus:outline-offset-2"
      >
        {language === 'ar' ? 'انتقل إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <GlobalHeader />

      <div className="flex-1 min-w-0 w-full max-w-full">
        <div key={`${currentRoute}-${routeRevision}`} className="tds-page-enter min-w-0 w-full max-w-full">
          {experiment ? (
            <StudyShell experiment={experiment}>{page}</StudyShell>
          ) : (
            page
          )}
        </div>
      </div>

      <GlobalFooter />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PreferencesProvider>
        <PlatformProvider>
          <NotebookProvider>
            <PlatformShell />
          </NotebookProvider>
        </PlatformProvider>
      </PreferencesProvider>
    </ErrorBoundary>
  );
}
