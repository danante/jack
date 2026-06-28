import type { Localized, TrustProof } from '@/types';

/** Copie des sections de confiance — bilingue FR/EN. */
export const trust = {
  why: {
    overline: { fr: 'Confiance & transparence', en: 'Trust & transparency' } as Localized,
    title: {
      fr: 'Pourquoi vous pouvez faire confiance à Jack',
      en: 'Why you can trust Jack',
    } as Localized,
    intro: {
      fr: "Mada Jack's Safari est une entreprise réelle, enregistrée et déclarée à Madagascar. Pas d'intermédiaire anonyme — une identité vérifiable et un interlocuteur unique.",
      en: "Mada Jack's Safari is a real business, registered and declared in Madagascar. No anonymous middleman — a verifiable identity and a single point of contact.",
    } as Localized,
  },

  google: {
    overline: { fr: 'Avis vérifiés', en: 'Verified reviews' } as Localized,
    title: { fr: 'Retrouvez-nous sur Google', en: 'Find us on Google' } as Localized,
    rating: '4.9',
    ratingMax: '5',
    reviewsCount: { fr: '120+ avis de voyageurs', en: '120+ traveller reviews' } as Localized,
    verified: {
      fr: 'Profil Google Business vérifié',
      en: 'Verified Google Business Profile',
    } as Localized,
    cta: { fr: 'Lire les avis sur Google', en: 'Read reviews on Google' } as Localized,
    note: {
      fr: 'Intégration Google à venir — lien et avis à connecter prochainement.',
      en: 'Google integration coming soon — profile link and reviews to be connected.',
    } as Localized,
  },

  travelers: {
    overline: { fr: 'Une clientèle internationale', en: 'An international clientele' } as Localized,
    title: {
      fr: 'La confiance de voyageurs du monde entier',
      en: 'Trusted by travellers from around the world',
    } as Localized,
    note: {
      fr: 'Des couples, des familles et des photographes venus de :',
      en: 'Couples, families and photographers from:',
    } as Localized,
  },

  map: {
    overline: { fr: 'Expertise locale', en: 'Local expertise' } as Localized,
    title: { fr: 'Les terrains de jeu de Jack', en: "Jack's playgrounds" } as Localized,
    intro: {
      fr: "Jack conçoit des voyages sur l'ensemble de l'île, avec une expertise pointue de l'Ouest et du Sud-Ouest — sa région d'origine.",
      en: 'Jack designs journeys across the whole island, with deep expertise in the West and Southwest — his home region.',
    } as Localized,
  },
};

/**
 * Preuves d'entreprise.
 * ⚠️ Valeurs PLACEHOLDER — à remplacer par les vrais numéros NIF / STAT de Jack.
 */
export const businessProofs: TrustProof[] = [
  {
    icon: 'file',
    label: { fr: 'NIF', en: 'Tax ID · NIF' },
    value: '4001 2345 678',
    description: {
      fr: "Numéro d'Identification Fiscale, Madagascar",
      en: 'Fiscal Identification Number, Madagascar',
    },
  },
  {
    icon: 'stat',
    label: { fr: 'STAT', en: 'Statistical no. · STAT' },
    value: '63040 11 2013 0 12345',
    description: {
      fr: "Numéro statistique d'entreprise",
      en: 'Business statistical registration',
    },
  },
  {
    icon: 'building',
    label: { fr: 'Entreprise enregistrée', en: 'Registered company' },
    value: 'Toliara · Madagascar',
    description: {
      fr: 'Déclarée et opérée localement depuis 2013',
      en: 'Declared and operated locally since 2013',
    },
  },
];

/** Repères des régions clés sur la carte (coordonnées dans le viewBox 300×520). */
export const mapMarkers: { slug: string; x: number; y: number }[] = [
  { slug: 'north', x: 192, y: 96 },
  { slug: 'highlands', x: 152, y: 250 },
  { slug: 'west', x: 104, y: 224 },
  { slug: 'southwest', x: 120, y: 378 },
];
