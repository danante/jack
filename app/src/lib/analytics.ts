declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Tracking minimal, sans dépendance externe (pas de Google Analytics pour l'instant).
 * - Pousse l'événement dans `window.dataLayer` (prêt pour GA4/GTM plus tard).
 * - Émet aussi un `CustomEvent` du même nom (n'importe quel listener peut écouter).
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: name, ...params });
  window.dispatchEvent(new CustomEvent(name, { detail: params }));

  if (import.meta.env.DEV) {
    console.debug(`[track] ${name}`, params);
  }
}

/** Suit un clic vers WhatsApp, avec la source (hero, footer, circuit...) et le modèle. */
export function trackWhatsAppClick(source: string, template?: string): void {
  trackEvent('whatsapp_click', { source, template });
}
