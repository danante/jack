import { db } from '@/admin/api/client';
import type { Database } from '@/types/database';

type Row = Database['public']['Tables']['destinations']['Row'];
type Insert = Database['public']['Tables']['destinations']['Insert'];
type Update = Database['public']['Tables']['destinations']['Update'];

export type Destination = Row;

export async function listDestinations(): Promise<Row[]> {
  const { data, error } = await db()
    .from('destinations')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createDestination(values: Insert): Promise<Row> {
  const { data, error } = await db().from('destinations').insert(values).select().single();
  if (error) throw error;
  return data;
}

export async function updateDestination(id: string, values: Update): Promise<Row> {
  const { data, error } = await db().from('destinations').update(values).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteDestination(id: string): Promise<void> {
  const { error } = await db().from('destinations').delete().eq('id', id);
  if (error) throw error;
}

export function setDestinationPublished(id: string, published: boolean): Promise<Row> {
  return updateDestination(id, { published });
}
