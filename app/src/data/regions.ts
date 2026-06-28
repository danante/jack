import type { Localized } from '@/types';

export interface Region {
  slug: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  places: Localized[];
  image?: string;
}

/** Grandes régions de Madagascar couvertes par Jack. */
export const regions: Region[] = [
  {
    slug: 'west',
    image: '/images/destinations/avenue-baobabs.svg',
    name: { fr: "L'Ouest", en: 'The West' },
    tagline: { fr: 'Baobabs & Tsingy', en: 'Baobabs & Tsingy' },
    description: {
      fr: "La région de Jack. Terre rouge, géants centenaires et formations calcaires classées à l'UNESCO, du canal du Mozambique aux forêts sèches.",
      en: "Jack's home region. Red earth, centuries-old giants and UNESCO limestone formations, from the Mozambique Channel to the dry forests.",
    },
    places: [
      { fr: 'Allée des Baobabs', en: 'Avenue of the Baobabs' },
      { fr: 'Tsingy de Bemaraha', en: 'Tsingy de Bemaraha' },
      { fr: 'Morondava', en: 'Morondava' },
      { fr: 'Réserve de Kirindy', en: 'Kirindy Reserve' },
    ],
  },
  {
    slug: 'southwest',
    image: '/images/destinations/isalo.svg',
    name: { fr: 'Le Sud-Ouest', en: 'The Southwest' },
    tagline: { fr: 'Canyons & lagons', en: 'Canyons & lagoons' },
    description: {
      fr: "Des canyons de l'Isalo aux lagons turquoise d'Ifaty et Anakao — randonnée, snorkeling et villages de pêcheurs vezo.",
      en: 'From the Isalo canyons to the turquoise lagoons of Ifaty and Anakao — hiking, snorkelling and Vezo fishing villages.',
    },
    places: [
      { fr: "Parc national de l'Isalo", en: 'Isalo National Park' },
      { fr: 'Ifaty', en: 'Ifaty' },
      { fr: 'Anakao', en: 'Anakao' },
      { fr: 'Toliara', en: 'Toliara' },
    ],
  },
  {
    slug: 'highlands',
    image: '/images/regions/highlands.svg',
    name: { fr: 'Les Hautes Terres', en: 'The Highlands' },
    tagline: { fr: 'Rizières & forêts pluviales', en: 'Rice fields & rainforest' },
    description: {
      fr: "Le cœur vivant de l'île — rizières en terrasses, villes coloniales, artisanat et forêts pluviales pleines de lémuriens.",
      en: 'The living heart of the island — terraced rice fields, colonial towns, craftsmanship and rainforests full of lemurs.',
    },
    places: [
      { fr: 'Antananarivo', en: 'Antananarivo' },
      { fr: 'Antsirabe', en: 'Antsirabe' },
      { fr: 'Ambalavao', en: 'Ambalavao' },
      { fr: 'Ranomafana', en: 'Ranomafana' },
    ],
  },
  {
    slug: 'north',
    image: '/images/destinations/anakao.svg',
    name: { fr: 'Le Nord', en: 'The North' },
    tagline: { fr: "Îles & mer d'émeraude", en: 'Islands & emerald sea' },
    description: {
      fr: "Lagons turquoise, plongée et nature préservée — Nosy Be, les Tsingy de l'Ankarana et la mer d'Émeraude.",
      en: 'Turquoise lagoons, diving and pristine nature — Nosy Be, the Ankarana Tsingy and the Emerald Sea.',
    },
    places: [
      { fr: 'Nosy Be', en: 'Nosy Be' },
      { fr: "Tsingy de l'Ankarana", en: 'Ankarana Tsingy' },
      { fr: "Mer d'Émeraude", en: 'Emerald Sea' },
      { fr: 'Diego-Suarez', en: 'Diego-Suarez' },
    ],
  },
];
