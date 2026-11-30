import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { SITE_CONTENT, type ActDefinition, type ActNumber } from '../content';

interface ActContextValue {
  currentAct: ActNumber;
  actInfo: ActDefinition;
  setCurrentAct: (act: ActNumber) => void;
}

const ActContext = createContext<ActContextValue | null>(null);

interface ActProviderProps {
  children: ReactNode;
  initialAct?: ActNumber;
}

/**
 * Manages the active narrative Act (I: Caída, II: Investigación, III: Esperanza)
 * and syncs the `data-act` attribute on `<html>` for smooth CSS token transitions.
 */
export function ActProvider({ children, initialAct = 1 }: ActProviderProps) {
  const [currentAct, setCurrentActState] = useState<ActNumber>(initialAct);

  const setCurrentAct = useCallback((act: ActNumber) => {
    setCurrentActState((prev) => (prev === act ? prev : act));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-act', String(currentAct));
  }, [currentAct]);

  const actInfo = useMemo(() => {
    return (
      SITE_CONTENT.acts.find((item) => item.id === currentAct) ??
      SITE_CONTENT.acts[0]
    );
  }, [currentAct]);

  const value = useMemo(
    () => ({
      currentAct,
      actInfo,
      setCurrentAct,
    }),
    [currentAct, actInfo, setCurrentAct],
  );

  return <ActContext.Provider value={value}>{children}</ActContext.Provider>;
}

export function useAct(): ActContextValue {
  const ctx = useContext(ActContext);
  if (!ctx) {
    throw new Error('useAct must be used within an ActProvider');
  }
  return ctx;
}
