import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Language, PlatformRoute } from '../types/platform';
import type { PhenomenonId, PhenomenonLabPreset } from '../types/phenomenon';
import {
  EXP01_DEFAULT_POV_NODE_ID,
  EXP01_SEED,
  RANDOM_10_IDS,
} from '../data/exp01Network';
import { EXPERIMENT_LIST } from '../data/experiments';
import { scrollBehavior as getScrollBehavior } from '../utils/motion';
import { formatSeed4 } from '../utils/majorityIllusionMath';
import { parseInvestigateUrlParams } from '../utils/investigateExport';

const STORAGE_KEY = 'tds_lang';

export type DiscoverBeat = 1 | 2 | 3;
export type Exp01Strategy = 'hubs' | 'random' | 'manual';

export interface ReferencesFilter {
  phenomenon?: PhenomenonId;
  highlightedRefId?: string;
}

export interface NavigateOptions {
  targetId?: string;
  instructorMode?: boolean;
  referencesFilter?: ReferencesFilter;
  investigatePreset?: PhenomenonLabPreset;
  /** Serialized state for the Study 02-04 labs, written to the `sim` parameter. */
  labState?: string;
}

interface PlatformContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  currentRoute: PlatformRoute;
  routeRevision: number;
  navigate: (route: PlatformRoute, options?: NavigateOptions) => void;
  isInstructorMode: boolean;
  setIsInstructorMode: (value: boolean) => void;
  userInitialGuess: number;
  setUserInitialGuess: (value: number) => void;
  discoverBeat: DiscoverBeat;
  setDiscoverBeat: (beat: DiscoverBeat) => void;
  exp01ActiveNodeIds: Set<number>;
  setExp01ActiveNodeIds: (ids: Set<number>) => void;
  exp01Strategy: Exp01Strategy;
  setExp01Strategy: (strategy: Exp01Strategy) => void;
  selectedPovNodeId: number | null;
  setSelectedPovNodeId: (id: number | null) => void;
  referencesFilter: ReferencesFilter;
  setReferencesFilter: (filter: ReferencesFilter) => void;
  activeLabPreset: PhenomenonLabPreset | null;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function isValidLanguage(value: string | null): value is Language {
  return value === 'ar' || value === 'en';
}

function isValidPhenomenonId(value: string | null): value is PhenomenonId {
  return EXPERIMENT_LIST.some((experiment) => experiment.id === value);
}

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'ar';
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (isValidLanguage(queryLang)) {
      try {
        window.localStorage.setItem(STORAGE_KEY, queryLang);
      } catch {
        // Ignore storage errors in restricted environments
      }
      return queryLang;
    }
  } catch {
    // Ignore malformed query strings
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLanguage(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access failures
  }

  return 'ar';
}

const VIEW_QUERY_BY_ROUTE: Partial<Record<PlatformRoute, string>> = {
  'exp01-theory': 'theory',
  'exp01-discover': 'discover',
  'exp01-explore': 'explore',
  'exp01-investigate': 'investigate',
  'exp01-applied': 'applied',
  'exp02-theory': 'spiral-theory',
  'exp02-lab': 'spiral-lab',
  'exp02-applied': 'spiral-applied',
  'exp03-theory': 'truth-theory',
  'exp03-lab': 'truth-lab',
  'exp03-applied': 'truth-applied',
  'exp04-theory': 'curation-theory',
  'exp04-lab': 'curation-lab',
  'exp04-applied': 'curation-applied',
  references: 'references',
  about: 'about',
  terms: 'terms',
  privacy: 'privacy',
};

const ROUTE_DOCUMENT_TITLES: Partial<
  Record<PlatformRoute, Record<Language, string>>
> = {
  home: {
    ar: 'THE DIGITAL SOCIETY — المجتمع الرقمي',
    en: 'THE DIGITAL SOCIETY — Interactive Media Experiences',
  },
  'exp01-theory': {
    ar: '01 · التأصيل النظري: وهم الأغلبية (Majority Illusion) — THE DIGITAL SOCIETY',
    en: '01 · Theoretical Framework: Majority Illusion — THE DIGITAL SOCIETY',
  },
  'exp01-discover': {
    ar: '01 · اكتشف: وهم الأغلبية (Majority Illusion) — THE DIGITAL SOCIETY',
    en: '01 · Discover: Majority Illusion — THE DIGITAL SOCIETY',
  },
  'exp01-explore': {
    ar: '02 · جرّب: محاكاة وهم الأغلبية — THE DIGITAL SOCIETY',
    en: '02 · Explore: Majority Illusion Simulation — THE DIGITAL SOCIETY',
  },
  'exp01-investigate': {
    ar: '03 · حلّل: مختبر وهم الأغلبية — THE DIGITAL SOCIETY',
    en: '03 · Investigate: Majority Illusion Lab — THE DIGITAL SOCIETY',
  },
  'exp01-applied': {
    ar: '03 · الدليل التطبيقي: وهم الأغلبية (Majority Illusion) — THE DIGITAL SOCIETY',
    en: '03 · Applied Guide: Majority Illusion — THE DIGITAL SOCIETY',
  },
  references: {
    ar: 'قاعدة المصادر والمراجع العلمية — THE DIGITAL SOCIETY',
    en: 'Scientific References — THE DIGITAL SOCIETY',
  },
  about: {
    ar: 'عن المنصة والمطوّر — THE DIGITAL SOCIETY',
    en: 'About & Creator — THE DIGITAL SOCIETY',
  },
  terms: {
    ar: 'شروط الاستخدام — THE DIGITAL SOCIETY',
    en: 'Terms of Use — THE DIGITAL SOCIETY',
  },
  privacy: {
    ar: 'سياسة الخصوصية — THE DIGITAL SOCIETY',
    en: 'Privacy Policy — THE DIGITAL SOCIETY',
  },
};

function getDocumentTitle(route: PlatformRoute, language: Language): string {
  const fixed = ROUTE_DOCUMENT_TITLES[route];
  if (fixed) return fixed[language];
  for (const experiment of EXPERIMENT_LIST) {
    const pillar = experiment.pillars.find((item) => item.route === route);
    if (pillar) {
      return `${experiment.number} · ${experiment.title[language]}: ${pillar.label[language]} — THE DIGITAL SOCIETY`;
    }
  }
  return 'THE DIGITAL SOCIETY';
}

function readRouteFromSearch(search: string): PlatformRoute {
  try {
    const params = new URLSearchParams(search);
    const view = params.get('view');
    const match = (
      Object.entries(VIEW_QUERY_BY_ROUTE) as Array<[PlatformRoute, string]>
    ).find(([route, value]) => value === view && route !== 'exp01-investigate');
    if (match) return match[0];
  } catch {
    // Ignore malformed search strings
  }
  const parsed = parseInvestigateUrlParams(search);
  return parsed.hasInvestigateView ? 'exp01-investigate' : 'home';
}

function readReferencesFilterFromSearch(search: string): ReferencesFilter {
  try {
    const params = new URLSearchParams(search);
    if (params.get('view') !== 'references') {
      return {};
    }
    const phenom = params.get('phenom');
    const ref = params.get('ref');
    return {
      phenomenon: isValidPhenomenonId(phenom) ? phenom : undefined,
      highlightedRefId: ref || undefined,
    };
  } catch {
    return {};
  }
}

function readInitialRoute(): PlatformRoute {
  return typeof window === 'undefined'
    ? 'home'
    : readRouteFromSearch(window.location.search);
}

function readInitialReferencesFilter(): ReferencesFilter {
  return typeof window === 'undefined'
    ? {}
    : readReferencesFilterFromSearch(window.location.search);
}

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [currentRoute, setCurrentRoute] = useState<PlatformRoute>(readInitialRoute);
  const [routeRevision, setRouteRevision] = useState(0);
  const [isInstructorMode, setIsInstructorMode] = useState<boolean>(false);
  const [userInitialGuess, setUserInitialGuessState] = useState<number>(75);
  const [discoverBeat, setDiscoverBeat] = useState<DiscoverBeat>(1);
  const [exp01ActiveNodeIds, setExp01ActiveNodeIds] = useState<Set<number>>(
    () => new Set<number>(RANDOM_10_IDS),
  );
  const [exp01Strategy, setExp01Strategy] = useState<Exp01Strategy>('random');
  const [selectedPovNodeId, setSelectedPovNodeId] = useState<number | null>(
    EXP01_DEFAULT_POV_NODE_ID,
  );
  const [referencesFilter, setReferencesFilter] = useState<ReferencesFilter>(
    readInitialReferencesFilter,
  );
  const [activeLabPreset, setActiveLabPreset] =
    useState<PhenomenonLabPreset | null>(null);
  const pendingTargetIdRef = useRef<string | null>(null);
  const previousNavigationRef = useRef({ currentRoute, routeRevision });

  const syncDocumentLanguage = useCallback((lang: Language) => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, []);

  useEffect(() => {
    syncDocumentLanguage(language);
  }, [language, syncDocumentLanguage]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = getDocumentTitle(currentRoute, language);
  }, [currentRoute, language]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const previous = previousNavigationRef.current;
    previousNavigationRef.current = { currentRoute, routeRevision };
    if (
      previous.currentRoute === currentRoute &&
      previous.routeRevision === routeRevision
    ) {
      return;
    }

    const targetId = pendingTargetIdRef.current;
    pendingTargetIdRef.current = null;
    const frame = window.requestAnimationFrame(() => {
      if (targetId) {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [currentRoute, routeRevision]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const nextRoute = readRouteFromSearch(window.location.search);
      setCurrentRoute(nextRoute);
      setIsInstructorMode(Boolean(event.state && event.state.instructorMode));
      setActiveLabPreset(null);
      if (event.state && event.state.referencesFilter) {
        setReferencesFilter(event.state.referencesFilter as ReferencesFilter);
      } else {
        setReferencesFilter(readReferencesFilterFromSearch(window.location.search));
      }
      pendingTargetIdRef.current = null;
      setRouteRevision((revision) => revision + 1);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang);
      syncDocumentLanguage(lang);
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Ignore storage access failures
      }
    },
    [syncDocumentLanguage],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  }, [language, setLanguage]);

  const setUserInitialGuess = useCallback((value: number) => {
    const clamped = Math.min(100, Math.max(0, Math.round(value)));
    setUserInitialGuessState(Number.isFinite(clamped) ? clamped : 75);
  }, []);

  const navigate = useCallback(
    (route: PlatformRoute, options?: NavigateOptions) => {
      const routeChanged = route !== currentRoute;
      const nextInstructorMode =
        typeof options?.instructorMode === 'boolean'
          ? options.instructorMode
          : isInstructorMode;

      const nextReferencesFilter: ReferencesFilter =
        route === 'references'
          ? options?.referencesFilter ?? (routeChanged ? {} : referencesFilter)
          : {};

      if (typeof options?.instructorMode === 'boolean') {
        setIsInstructorMode(options.instructorMode);
      }

      if (route === 'references') {
        if (options?.referencesFilter !== undefined || routeChanged) {
          setReferencesFilter(nextReferencesFilter);
        }
      } else if (
        referencesFilter.phenomenon !== undefined ||
        referencesFilter.highlightedRefId !== undefined
      ) {
        setReferencesFilter({});
      }

      if (route === 'exp01-investigate' && options?.investigatePreset) {
        setActiveLabPreset(options.investigatePreset);
      } else if (routeChanged || activeLabPreset !== null) {
        setActiveLabPreset(null);
      }

      if (routeChanged) {
        pendingTargetIdRef.current = options?.targetId ?? null;
        setCurrentRoute(route);
      }

      if (
        typeof window !== 'undefined' &&
        (routeChanged ||
          (route === 'references' && options?.referencesFilter !== undefined) ||
          (route === 'exp01-investigate' && options?.investigatePreset !== undefined))
      ) {
        try {
          const url = new URL(window.location.href);
          if (route === 'home') {
            url.searchParams.delete('view');
          } else {
            const viewValue = VIEW_QUERY_BY_ROUTE[route];
            if (viewValue) {
              url.searchParams.set('view', viewValue);
            }
          }
          if (options?.labState) {
            url.searchParams.set('sim', options.labState);
          } else {
            url.searchParams.delete('sim');
          }
          if (route !== 'exp01-investigate') {
            for (const key of ['net', 'assort', 'strat', 'p', 'seed', 'xray']) {
              url.searchParams.delete(key);
            }
          } else if (options?.investigatePreset) {
            const preset = options.investigatePreset;
            url.searchParams.set('net', preset.topology);
            url.searchParams.set('assort', preset.assortativity);
            url.searchParams.set('strat', preset.strategy);
            url.searchParams.set('p', String(preset.prevalence));
            url.searchParams.set('seed', formatSeed4(EXP01_SEED));
            url.searchParams.set('xray', preset.xRay ? '1' : '0');
          }
          if (route === 'references') {
            if (nextReferencesFilter.phenomenon) {
              url.searchParams.set('phenom', nextReferencesFilter.phenomenon);
            } else {
              url.searchParams.delete('phenom');
            }
            if (nextReferencesFilter.highlightedRefId) {
              url.searchParams.set('ref', nextReferencesFilter.highlightedRefId);
            } else {
              url.searchParams.delete('ref');
            }
          } else {
            url.searchParams.delete('phenom');
            url.searchParams.delete('ref');
          }
          window.history.pushState(
            {
              route,
              instructorMode: nextInstructorMode,
              referencesFilter: nextReferencesFilter,
            },
            '',
            url.toString(),
          );
        } catch {
          // Ignore URL history update errors in sandboxed iframes
        }
      } else if (typeof window !== 'undefined') {
        const behavior = getScrollBehavior();
        if (options?.targetId) {
          document
            .getElementById(options.targetId)
            ?.scrollIntoView({ behavior, block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior });
        }
      }
    },
    [currentRoute, isInstructorMode, referencesFilter, activeLabPreset],
  );

  const value = useMemo<PlatformContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      currentRoute,
      routeRevision,
      navigate,
      isInstructorMode,
      setIsInstructorMode,
      userInitialGuess,
      setUserInitialGuess,
      discoverBeat,
      setDiscoverBeat,
      exp01ActiveNodeIds,
      setExp01ActiveNodeIds,
      exp01Strategy,
      setExp01Strategy,
      selectedPovNodeId,
      setSelectedPovNodeId,
      referencesFilter,
      setReferencesFilter,
      activeLabPreset,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      currentRoute,
      routeRevision,
      navigate,
      isInstructorMode,
      userInitialGuess,
      setUserInitialGuess,
      discoverBeat,
      exp01ActiveNodeIds,
      exp01Strategy,
      selectedPovNodeId,
      referencesFilter,
      activeLabPreset,
    ],
  );

  return (
    <PlatformContext.Provider value={value}>
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform must be used inside a PlatformProvider');
  }
  return ctx;
}
