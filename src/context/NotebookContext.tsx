import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getExperimentByRoute } from '../data/experiments';
import type { PhenomenonId } from '../types/phenomenon';
import type { PlatformRoute } from '../types/platform';
import { usePlatform } from './PlatformContext';

const STORAGE_KEY = 'tds_notebook';

/** Two numbers worth comparing from one lab, e.g. a guess and the outcome. */
export interface NotebookFinding {
  first: number;
  second: number;
}

interface NotebookData {
  findings: Partial<Record<PhenomenonId, NotebookFinding>>;
  worksheets: Partial<Record<PhenomenonId, Record<string, string>>>;
  /** Ids of the in-chapter figures the reader has finished playing with. */
  played: readonly string[];
  /** The last study page opened, so the home page can offer to resume it. */
  lastRoute?: PlatformRoute;
}

interface NotebookValue extends NotebookData {
  recordFinding: (id: PhenomenonId, finding: NotebookFinding) => void;
  updateWorksheet: (id: PhenomenonId, field: string, value: string) => void;
  markPlayed: (figureId: string) => void;
  clearWorksheet: (id: PhenomenonId) => void;
  clearNotebook: () => void;
}

const EMPTY: NotebookData = { findings: {}, worksheets: {}, played: [] };
const NotebookContext = createContext<NotebookValue | null>(null);

function readStored(): NotebookData {
  try {
    const parsed: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? 'null',
    );
    if (parsed && typeof parsed === 'object') {
      const data = parsed as Partial<NotebookData>;
      return {
        findings: data.findings ?? {},
        worksheets: data.worksheets ?? {},
        played: Array.isArray(data.played) ? data.played : [],
        lastRoute:
          data.lastRoute && getExperimentByRoute(data.lastRoute)
            ? data.lastRoute
            : undefined,
      };
    }
  } catch {
    // Storage is blocked or the entry is malformed: start empty.
  }
  return EMPTY;
}

function persist(data: NotebookData) {
  try {
    if (data === EMPTY) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // The notebook still works for this visit.
  }
}

/** The reader's own notes. Kept in this browser only. */
export function NotebookProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<NotebookData>(readStored);

  const update = useCallback((change: (prev: NotebookData) => NotebookData) => {
    setData((prev) => {
      const next = change(prev);
      persist(next);
      return next;
    });
  }, []);

  const { currentRoute } = usePlatform();
  useEffect(() => {
    if (!getExperimentByRoute(currentRoute)) return;
    update((prev) =>
      prev.lastRoute === currentRoute ? prev : { ...prev, lastRoute: currentRoute },
    );
  }, [currentRoute, update]);

  const value = useMemo<NotebookValue>(
    () => ({
      ...data,
      recordFinding: (id, finding) =>
        update((prev) => ({
          ...prev,
          findings: { ...prev.findings, [id]: finding },
        })),
      updateWorksheet: (id, field, text) =>
        update((prev) => ({
          ...prev,
          worksheets: {
            ...prev.worksheets,
            [id]: { ...prev.worksheets[id], [field]: text },
          },
        })),
      markPlayed: (figureId) =>
        update((prev) =>
          prev.played.includes(figureId)
            ? prev
            : { ...prev, played: [...prev.played, figureId] },
        ),
      clearWorksheet: (id) =>
        update((prev) => {
          const worksheets = { ...prev.worksheets };
          delete worksheets[id];
          return { ...prev, worksheets };
        }),
      clearNotebook: () => update(() => EMPTY),
    }),
    [data, update],
  );

  return (
    <NotebookContext.Provider value={value}>{children}</NotebookContext.Provider>
  );
}

export function useNotebook(): NotebookValue {
  const ctx = useContext(NotebookContext);
  if (!ctx) throw new Error('useNotebook must be used inside a NotebookProvider');
  return ctx;
}
