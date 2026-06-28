import { db } from '@/admin/api/client';
import type { Database } from '@/types/database';

type Row = Database['public']['Tables']['reviews']['Row'];
type Insert = Database['public']['Tables']['reviews']['Insert'];
type Update = Database['public']['Tables']['reviews']['Update'];

export type Review = Row;

export async function listReviews(): Promise<Row[]> {
  const { data, error } = await db()
    .from('reviews')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createReview(values: Insert): Promise<Row> {
  const { data, error } = await db().from('reviews').insert(values).select().single();
  if (error) throw error;
  return data;
}

export async function updateReview(id: string, values: Update): Promise<Row> {
  const { data, error } = await db().from('reviews').update(values).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteReview(id: string): Promise<void> {
  const { error } = await db().from('reviews').delete().eq('id', id);
  if (error) throw error;
}

export function setReviewPublished(id: string, published: boolean): Promise<Row> {
  return updateReview(id, { published });
}
