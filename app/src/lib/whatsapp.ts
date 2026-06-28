import { siteConfig } from '@/data/siteConfig';

/**
 * Construit une URL `wa.me` vers le WhatsApp de Jack, avec un message
 * éventuellement pré-rempli (ex. nom d'un circuit).
 *
 * Point d'entrée UNIQUE pour tous les liens WhatsApp du site → cohérence et
 * futur point de mesure analytics (Lot 7).
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
