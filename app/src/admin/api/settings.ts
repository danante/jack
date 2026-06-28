import { db } from '@/admin/api/client';
import type { Json } from '@/types/database';

/** Récupère tous les réglages sous forme de map clé → valeur. */
export async function getSettings(): Promise<Record<string, Json>> {
  const { data, error } = await db().from('settings').select('*');
  if (error) throw error;
  const map: Record<string, Json> = {};
  for (const row of data ?? []) {
    map[row.key] = row.value;
  }
  return map;
}

/** Crée ou met à jour un réglage (upsert sur la clé primaire). */
export async function upsertSetting(key: string, value: Json): Promise<void> {
  const { error } = await db().from('settings').upsert({ key, value });
  if (error) throw error;
}
