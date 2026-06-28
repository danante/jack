import type { Localized } from '@/types';

interface SeoEntry {
  title: Localized;
  description: Localized;
}

/** Méta-données SEO par page — bilingue FR/EN. */
export const seo: Record<string, SeoEntry> = {
  home: {
    title: {
      fr: "Mada Jack's Safari — Voyages privés sur mesure à Madagascar",
      en: "Mada Jack's Safari — Private tailor-made journeys in Madagascar",
    },
    description: {
      fr: "Expéditions 4x4 privées conçues et guidées par Jack, expert local. Baobabs, Tsingy, lémuriens et lagons — un voyage sur mesure, organisé de A à Z. Écrivez à Jack sur WhatsApp.",
      en: 'Private 4x4 expeditions designed and guided by Jack, a local expert. Baobabs, Tsingy, lemurs and lagoons — a tailor-made trip, organised end to end. Message Jack on WhatsApp.',
    },
  },
  about: {
    title: { fr: "À propos de Jack — Mada Jack's Safari", en: "About Jack — Mada Jack's Safari" },
    description: {
      fr: "Rencontrez Jack : expert local du 4x4, né dans l'Ouest de Madagascar, il planifie, conduit et guide chaque voyage lui-même. 15+ ans d'expérience, FR & EN.",
      en: 'Meet Jack: a local 4x4 expert born in western Madagascar, who plans, drives and guides every journey himself. 15+ years of experience, English & French.',
    },
  },
  destinations: {
    title: { fr: "Destinations à Madagascar — Mada Jack's Safari", en: "Madagascar destinations — Mada Jack's Safari" },
    description: {
      fr: "Explorez Madagascar région par région : l'Ouest et ses baobabs, le Sud-Ouest et ses lagons, les Hautes Terres et le Nord. Des circuits à façonner avec Jack.",
      en: 'Explore Madagascar region by region: the baobab West, the lagoon Southwest, the Highlands and the North. Journeys to shape together with Jack.',
    },
  },
  tours: {
    title: { fr: "Circuits & voyages sur mesure — Mada Jack's Safari", en: "Tours & tailor-made journeys — Mada Jack's Safari" },
    description: {
      fr: "Des circuits signature 100 % personnalisables : Expédition de l'Ouest, Voyage du Sud, lune de miel, safari photo, famille. Durées, prix indicatifs et CTA WhatsApp.",
      en: 'Fully customisable signature journeys: Western Expedition, Southern Journey, honeymoon, photo safari, family. Durations, indicative prices and WhatsApp enquiry.',
    },
  },
  reviews: {
    title: { fr: "Avis voyageurs — Mada Jack's Safari", en: "Traveller reviews — Mada Jack's Safari" },
    description: {
      fr: "La confiance de voyageurs des quatre continents. Lisez les avis de couples, familles et photographes ayant voyagé à Madagascar avec Jack.",
      en: 'Trusted by travellers from four continents. Read reviews from couples, families and photographers who travelled across Madagascar with Jack.',
    },
  },
  contact: {
    title: { fr: "Contact — Mada Jack's Safari", en: "Contact — Mada Jack's Safari" },
    description: {
      fr: 'Écrivez à Jack en français ou en anglais. WhatsApp, email ou téléphone — il répond personnellement, généralement en quelques heures.',
      en: 'Message Jack in English or French. WhatsApp, email or phone — he answers personally, usually within a few hours.',
    },
  },
  notFound: {
    title: { fr: "Page introuvable — Mada Jack's Safari", en: "Page not found — Mada Jack's Safari" },
    description: {
      fr: "Cette page n'existe pas. Revenez à l'accueil pour découvrir les voyages de Mada Jack's Safari.",
      en: "This page doesn't exist. Head back home to discover Mada Jack's Safari journeys.",
    },
  },
};
