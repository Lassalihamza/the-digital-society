import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'tds_prefs';

export const THEMES = ['paper', 'mist', 'grove', 'clay', 'night', 'contrast'] as const;
export const TYPEFACES = ['editorial', 'book', 'kufi', 'clear'] as const;
export const SCALES = [0.94, 1, 1.12, 1.26] as const;
export const LOOKS = ['plain', 'glasses', 'hijab', 'cap', 'curls', 'headphones'] as const;
export const TONES = ['primary', 'secondary', 'info', 'warning', 'plum'] as const;

export type Theme = (typeof THEMES)[number];
export type Typeface = (typeof TYPEFACES)[number];
export type FigureLook = (typeof LOOKS)[number];
export type FigureTone = (typeof TONES)[number];

export interface Preferences {
  theme: Theme;
  typeface: Typeface;
  /** Index into SCALES. */
  scale: number;
  airy: boolean;
  calm: boolean;
  spotlight: boolean;
  /** The reader's own figure, which stands in for "you" in the diagrams. */
  look: FigureLook;
  tone: FigureTone;
}

export const DEFAULT_PREFERENCES: Preferences = {
  theme: 'paper',
  typeface: 'editorial',
  scale: 1,
  airy: false,
  calm: false,
  spotlight: false,
  look: 'glasses',
  tone: 'info',
};

/** Keeps only values this version understands, so old or edited entries are safe. */
export function parsePreferences(source: string | null): Preferences {
  let raw: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(source ?? 'null');
    if (parsed && typeof parsed === 'object') raw = parsed as Record<string, unknown>;
  } catch {
    // Malformed entry: fall back to the defaults.
  }
  const pick = <T extends string>(options: readonly T[], value: unknown, fallback: T): T =>
    options.find((option) => option === value) ?? fallback;
  const d = DEFAULT_PREFERENCES;
  return {
    theme: pick(THEMES, raw.theme, d.theme),
    typeface: pick(TYPEFACES, raw.typeface, d.typeface),
    scale:
      typeof raw.scale === 'number' && raw.scale in SCALES ? raw.scale : d.scale,
    airy: raw.airy === true,
    calm: raw.calm === true,
    spotlight: raw.spotlight === true,
    look: pick(LOOKS, raw.look, d.look),
    tone: pick(TONES, raw.tone, d.tone),
  };
}

const FONT_QUERY: Partial<Record<Typeface, string>> = {
  book: 'family=Amiri:wght@400;700&family=Source+Serif+4:wght@400;600',
  kufi: 'family=Reem+Kufi:wght@500;600&family=Bricolage+Grotesque:wght@600',
  clear: 'family=Readex+Pro:wght@400;500;600',
};

export function loadTypeface(typeface: Typeface) {
  const query = FONT_QUERY[typeface];
  const id = `tds-font-${typeface}`;
  if (!query || document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${query}&display=swap`;
  document.head.append(link);
}

function applyPreferences(prefs: Preferences) {
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.dataset.type = prefs.typeface;
  root.dataset.spacing = prefs.airy ? 'airy' : 'regular';
  root.dataset.motion = prefs.calm ? 'calm' : 'full';
  root.dataset.spotlight = prefs.spotlight ? 'on' : 'off';
  root.style.setProperty('--reading-scale', String(SCALES[prefs.scale]));
  loadTypeface(prefs.typeface);
  const ground = getComputedStyle(root).getPropertyValue('--color-bg-paper').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', ground);
}

interface PreferencesValue {
  prefs: Preferences;
  setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
  resetPreferences: () => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Preferences>(() => {
    try {
      return parsePreferences(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  useEffect(() => {
    applyPreferences(prefs);
    try {
      if (prefs === DEFAULT_PREFERENCES) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Storage is blocked: the choice still holds for this visit.
    }
  }, [prefs]);

  const setPreference = useCallback<PreferencesValue['setPreference']>(
    (key, value) => setPrefs((prev) => ({ ...prev, [key]: value })),
    [],
  );
  const resetPreferences = useCallback(() => setPrefs(DEFAULT_PREFERENCES), []);

  const value = useMemo(
    () => ({ prefs, setPreference, resetPreferences }),
    [prefs, setPreference, resetPreferences],
  );
  return (
    <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used inside a PreferencesProvider');
  return ctx;
}
