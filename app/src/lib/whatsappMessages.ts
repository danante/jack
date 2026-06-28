import type { Lang } from '@/hooks/useLocale';

/** Détails issus du formulaire de contact (modèle « devis »). */
export interface QuoteDetails {
  name: string;
  email: string;
  travellers: string;
  dates: string;
  message: string;
}

/**
 * Modèles de messages WhatsApp pré-remplis — bilingues FR/EN, centralisés.
 * Un seul endroit pour ajuster la façon dont Jack reçoit les demandes.
 */
export const whatsappMessages = {
  /** Demande générale. */
  general(lang: Lang): string {
    return lang === 'fr'
      ? "Bonjour Jack, j'aimerais commencer à planifier mon voyage à Madagascar."
      : "Hi Jack, I'd like to start planning my trip to Madagascar.";
  },

  /** Demande de circuit (avec le nom du circuit). */
  tour(lang: Lang, tourTitle: string): string {
    return lang === 'fr'
      ? `Bonjour Jack, je suis intéressé(e) par le circuit « ${tourTitle} ». Pouvez-vous m'en dire plus ?`
      : `Hi Jack, I'm interested in the "${tourTitle}" journey. Could you tell me more?`;
  },

  /** Demande de voyage 100 % sur mesure. */
  custom(lang: Lang): string {
    return lang === 'fr'
      ? "Bonjour Jack, j'aimerais un voyage 100 % sur mesure à Madagascar. Voici ce qui me fait envie : "
      : "Hi Jack, I'd love a fully tailor-made trip to Madagascar. Here's what I have in mind: ";
  },

  /** Demande de devis — version simple, ou détaillée depuis le formulaire. */
  quote(lang: Lang, details?: QuoteDetails): string {
    if (!details) {
      return lang === 'fr'
        ? "Bonjour Jack, j'aimerais recevoir un devis pour un voyage à Madagascar."
        : "Hi Jack, I'd like a quote for a trip to Madagascar.";
    }
    const { name, email, travellers, dates, message } = details;
    return lang === 'fr'
      ? `Bonjour Jack,\n\nJe m'appelle ${name}.\nVoyageurs : ${travellers}\nDates : ${dates}\n\n${message}\n\nEmail : ${email}`
      : `Hi Jack,\n\nMy name is ${name}.\nTravellers: ${travellers}\nDates: ${dates}\n\n${message}\n\nEmail: ${email}`;
  },
};

export type WhatsAppTemplate = keyof typeof whatsappMessages;
