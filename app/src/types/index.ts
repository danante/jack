/**
 * Types partagés du projet.
 * Le contenu traduisible utilise `Localized` ({ fr, en }) — résolu via `useLocale`.
 */

export type Localized = { fr: string; en: string };

/** Titre de section en trois parties, avec mot-accent serif italique au milieu/à la fin. */
export interface AccentTitle {
  lead: Localized;
  accent: Localized;
  trail: Localized;
}

export interface NavItem {
  /** Clé de traduction sous `nav.*` */
  key: string;
  /** Chemin de la route */
  path: string;
}

/** Statistique de réassurance (trust bar). */
export interface Stat {
  value: string;
  label: Localized;
}

export type WhyIcon = 'compass' | 'shield' | 'tailor' | 'direct';

/** Carte « Pourquoi voyager avec Jack ». */
export interface WhyCard {
  icon: WhyIcon;
  title: Localized;
  text: Localized;
}

/** Destination / région. */
export interface Destination {
  slug: string;
  name: Localized;
  region: Localized;
  summary?: Localized;
  image?: string;
  photos?: number;
  featured?: boolean;
}

/** Itinéraire / circuit signature. */
export interface Tour {
  slug: string;
  title: Localized;
  durationDays: number;
  travellers: Localized;
  summary: Localized;
  highlights: Localized[];
  priceFrom?: number;
  image?: string;
}

/** Témoignage client. */
export interface Testimonial {
  quote: Localized;
  author: string;
  /** Ligne de contexte : ville, pays · circuit · mois. */
  meta: Localized;
  rating: number;
}

/** Contenu de la section « Meet Jack ». */
export interface MeetJackContent {
  overline: Localized;
  quote: Localized;
  paragraphs: Localized[];
  locationTag: string;
  image?: string;
  imageAlt?: Localized;
}

export type TrustIcon = 'file' | 'stat' | 'building' | 'shield' | 'star';

/** Preuve d'entreprise / signal de confiance (NIF, STAT, enregistrement...). */
export interface TrustProof {
  icon: TrustIcon;
  label: Localized;
  value: string;
  description: Localized;
}

/** Pays d'origine des voyageurs. */
export interface Country {
  code: string;
  flag: string;
  name: Localized;
}
