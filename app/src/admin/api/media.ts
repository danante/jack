import { db } from '@/admin/api/client';
import type { Database } from '@/types/database';

type Row = Database['public']['Tables']['media']['Row'];
type Insert = Database['public']['Tables']['media']['Insert'];

export type Media = Row;

interface CloudinaryUploadResponse {
  public_id: string;
  secure_url: string;
  width?: number;
  height?: number;
}

export interface UploadResult {
  publicId: string;
  url: string;
  width: number | null;
  height: number | null;
  type: 'image' | 'video';
}

/**
 * Upload NON SIGNÉ vers Cloudinary (preset unsigned — pas de secret côté client).
 * Détecte image vs vidéo selon le type MIME du fichier.
 */
export async function uploadToCloudinary(file: File): Promise<UploadResult> {
  const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
  if (!cloud || !preset) {
    throw new Error('Cloudinary non configuré (.env : cloud name + upload preset).');
  }

  const resourceType: 'image' | 'video' = file.type.startsWith('video') ? 'video' : 'image';
  const form = new FormData();
  form.append('file', file);
  form.append('upload_preset', preset);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/${resourceType}/upload`, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    throw new Error("Échec de l'upload Cloudinary.");
  }
  const json = (await res.json()) as CloudinaryUploadResponse;
  return {
    publicId: json.public_id,
    url: json.secure_url,
    width: json.width ?? null,
    height: json.height ?? null,
    type: resourceType,
  };
}

export async function listMedia(): Promise<Row[]> {
  const { data, error } = await db()
    .from('media')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createMedia(values: Insert): Promise<Row> {
  const { data, error } = await db().from('media').insert(values).select().single();
  if (error) throw error;
  return data;
}

/**
 * Supprime la RÉFÉRENCE en base. L'asset reste dans Cloudinary (sa suppression
 * nécessite une signature serveur — à brancher via une Edge Function plus tard).
 */
export async function deleteMedia(id: string): Promise<void> {
  const { error } = await db().from('media').delete().eq('id', id);
  if (error) throw error;
}
