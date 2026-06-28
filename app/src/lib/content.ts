import { supabase } from '@/lib/supabase';
import { cloudinaryUrl } from '@/lib/cloudinary';
import type { Destination, Tour, Testimonial, Localized } from '@/types';

/**
 * Couche de contenu PUBLIQUE.
 * Lit le contenu PUBLIÉ (published = true) depuis Supabase et le mappe vers les
 * types du site vitrine. Ce module n'est importé (dynamiquement) que lorsque
 * Supabase est configuré — il ne contient AUCUN code admin.
 */

function loc(json: unknown): Localized {
  if (json && typeof json === 'object' && !Array.isArray(json)) {
    const o = json as Record<string, unknown>;
    return {
      fr: typeof o.fr === 'string' ? o.fr : '',
      en: typeof o.en === 'string' ? o.en : '',
    };
  }
  return { fr: '', en: '' };
}

function locArray(json: unknown): Localized[] {
  return Array.isArray(json) ? json.map(loc) : [];
}

/** Transforme un public_id Cloudinary en URL livrable (ou undefined → fallback visuel). */
function image(publicId: string | null): string | undefined {
  if (!publicId) return undefined;
  return cloudinaryUrl(publicId) ?? undefined;
}

async function fetchDestinations(): Promise<Destination[]> {
  const { data, error } = await supabase!
    .from('destinations')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    slug: row.slug,
    name: loc(row.name),
    region: loc(row.region),
    summary: row.summary ? loc(row.summary) : undefined,
    image: image(row.cover_image),
    photos: row.photos ?? undefined,
    featured: row.featured,
  }));
}

async function fetchTours(): Promise<Tour[]> {
  const { data, error } = await supabase!
    .from('tours')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    slug: row.slug,
    title: loc(row.title),
    summary: loc(row.summary),
    travellers: loc(row.travellers),
    highlights: locArray(row.highlights),
    durationDays: row.duration_days ?? 0,
    priceFrom: row.price_from ?? undefined,
    image: image(row.cover_image),
  }));
}

async function fetchReviews(): Promise<Testimonial[]> {
  const { data, error } = await supabase!
    .from('reviews')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    quote: loc(row.quote),
    author: row.author,
    meta: loc(row.meta),
    rating: row.rating,
  }));
}

async function fetchSettings(): Promise<Record<string, unknown>> {
  const { data, error } = await supabase!.from('settings').select('*');
  if (error) throw error;
  const map: Record<string, unknown> = {};
  for (const row of data ?? []) {
    map[row.key] = row.value;
  }
  return map;
}

export interface PublicContent {
  destinations: Destination[];
  tours: Tour[];
  reviews: Testimonial[];
  settings: Record<string, unknown> | null;
}

/** Charge tout le contenu publié. Lève une erreur si Supabase indisponible. */
export async function loadAllContent(): Promise<PublicContent> {
  if (!supabase) throw new Error('Supabase non configuré.');
  const [destinations, tours, reviews, settings] = await Promise.all([
    fetchDestinations(),
    fetchTours(),
    fetchReviews(),
    fetchSettings(),
  ]);
  return { destinations, tours, reviews, settings };
}
