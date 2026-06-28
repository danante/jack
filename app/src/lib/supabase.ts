import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** Vrai si les variables d'environnement Supabase sont présentes. */
export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * Client Supabase typé (anon key, côté navigateur).
 * `null` tant que l'environnement n'est pas configuré — les consommateurs
 * doivent vérifier `isSupabaseConfigured` (utilisé à partir du dashboard, Lot 9.2+).
 */
export const supabase = isSupabaseConfigured
  ? createClient<Database>(url as string, anonKey as string)
  : null;
