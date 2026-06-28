import { db } from '@/admin/api/client';
import type { Database } from '@/types/database';

type Row = Database['public']['Tables']['tours']['Row'];
type Insert = Database['public']['Tables']['tours']['Insert'];
type Update = Database['public']['Tables']['tours']['Update'];

export type Tour = Row;

export async function listTours(): Promise<Row[]> {
  const { data, error } = await db()
    .from('tours')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createTour(values: Insert): Promise<Row> {
  const { data, error } = await db().from('tours').insert(values).select().single();
  if (error) throw error;
  return data;
}

export async function updateTour(id: string, values: Update): Promise<Row> {
  const { data, error } = await db().from('tours').update(values).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteTour(id: string): Promise<void> {
  const { error } = await db().from('tours').delete().eq('id', id);
  if (error) throw error;
}

export function setTourPublished(id: string, published: boolean): Promise<Row> {
  return updateTour(id, { published });
}
