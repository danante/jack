import { Cloudinary } from '@cloudinary/url-gen';

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

/** Vrai si le nom de cloud Cloudinary est configuré. */
export const isCloudinaryConfigured = Boolean(cloudName);

/**
 * Client Cloudinary (delivery / génération d'URL uniquement — pas de secret).
 * Les uploads signés se feront plus tard côté serveur (Edge Function), jamais ici.
 */
export const cld = isCloudinaryConfigured
  ? new Cloudinary({ cloud: { cloudName: cloudName as string } })
  : null;

/**
 * Construit une URL de livraison optimisée pour un `public_id` Cloudinary.
 * Transformation par défaut : format + qualité automatiques (`f_auto,q_auto`).
 * Retourne `undefined` si Cloudinary n'est pas configuré (le code appelant
 * conserve alors son image de repli locale).
 */
export function cloudinaryUrl(publicId: string, transformation = 'f_auto,q_auto'): string | undefined {
  if (!cld) return undefined;
  return cld.image(publicId).addTransformation(transformation).toURL();
}
