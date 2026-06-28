import { supabase } from '@/lib/supabase';

/** Retourne le client Supabase ou lève une erreur claire si non configuré. */
export function db() {
  if (!supabase) {
    throw new Error("Backend non configuré — renseignez les variables Supabase dans .env.");
  }
  return supabase;
}
