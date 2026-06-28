import { siteConfig } from '@/data/siteConfig';

// Re-export pour offrir un point d'import unique pour toute la prise de contact.
export { buildWhatsAppUrl } from '@/lib/whatsapp';

/**
 * Coordonnées centralisées du site (source unique côté code).
 * Les valeurs brutes vivent dans `data/siteConfig.ts` (placeholders à remplacer).
 */
export const contact = {
  whatsappNumber: siteConfig.whatsappNumber,
  whatsappDisplay: siteConfig.whatsappDisplay,
  phone: siteConfig.phone,
  email: siteConfig.email,
  location: siteConfig.location,
  coords: siteConfig.coords,
} as const;

/** Construit un lien `mailto:` avec sujet et corps optionnels. */
export function mailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${contact.email}${query ? `?${query}` : ''}`;
}

/** Construit un lien `tel:` (nettoyé pour ne garder que + et chiffres). */
export function telUrl(): string {
  return `tel:${contact.phone.replace(/[^+\d]/g, '')}`;
}
