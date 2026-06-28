/* eslint-disable react-refresh/only-export-components -- provider + hook co-localisés */
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Destination, Tour, Testimonial } from '@/types';
import { destinations as fallbackDestinations } from '@/data/destinations';
import { tours as fallbackTours } from '@/data/tours';
import { testimonials as fallbackReviews } from '@/data/testimonials';

interface ContentValue {
  destinations: Destination[];
  tours: Tour[];
  reviews: Testimonial[];
  settings: Record<string, unknown> | null;
  /** Origine effective des données affichées. */
  source: 'fallback' | 'cms';
}

const fallbackContent: ContentValue = {
  destinations: fallbackDestinations,
  tours: fallbackTours,
  reviews: fallbackReviews,
  settings: null,
  source: 'fallback',
};

const ContentContext = createContext<ContentValue>(fallbackContent);

// Détection SANS importer le client Supabase (garde le bundle public léger).
const supabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
);

/**
 * Fournit le contenu du site public.
 * - Rendu initial = données locales `/data` (aucun flash, aucun chargement requis).
 * - Si Supabase est configuré : import DYNAMIQUE de la couche content, puis
 *   remplacement par le contenu publié. En cas d'erreur, on garde le fallback.
 * - Si Supabase n'est pas configuré : la couche content (et supabase) n'est
 *   jamais importée.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentValue>(fallbackContent);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let active = true;
    void import('@/lib/content')
      .then(async (mod) => {
        try {
          const loaded = await mod.loadAllContent();
          if (active) setContent({ ...loaded, source: 'cms' });
        } catch {
          // On conserve le fallback /data.
        }
      })
      .catch(() => {
        // Échec d'import : on garde le fallback.
      });
    return () => {
      active = false;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentValue {
  return useContext(ContentContext);
}
