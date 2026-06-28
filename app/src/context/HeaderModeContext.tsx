/* eslint-disable react-refresh/only-export-components -- contexte + hooks co-localisés (pattern idiomatique) */
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type HeaderMode = 'solid' | 'overlay';

interface HeaderModeValue {
  mode: HeaderMode;
  setMode: (mode: HeaderMode) => void;
}

const HeaderModeContext = createContext<HeaderModeValue>({
  mode: 'solid',
  setMode: () => {},
});

/**
 * Fournit le mode d'affichage du header.
 * - `solid`   : fond crème, texte sombre (pages de contenu).
 * - `overlay` : transparent sur fond sombre (pages avec hero plein écran).
 */
export function HeaderModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<HeaderMode>('solid');
  return (
    <HeaderModeContext.Provider value={{ mode, setMode }}>{children}</HeaderModeContext.Provider>
  );
}

export function useHeaderMode(): HeaderModeValue {
  return useContext(HeaderModeContext);
}

/**
 * À appeler dans une page possédant un hero sombre plein écran (utilisé au Lot 3+).
 * Active le header transparent puis le réinitialise au démontage.
 */
export function useOverlayHeader(enabled = true): void {
  const { setMode } = useContext(HeaderModeContext);
  useEffect(() => {
    setMode(enabled ? 'overlay' : 'solid');
    return () => setMode('solid');
  }, [enabled, setMode]);
}
