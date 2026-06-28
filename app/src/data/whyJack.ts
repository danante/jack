import type { WhyCard } from '@/types';

/** Cartes de la section « Pourquoi voyager avec Jack ». */
export const whyCards: WhyCard[] = [
  {
    icon: 'compass',
    title: { fr: 'Local depuis toujours', en: 'Local for life' },
    text: {
      fr: "Né et élevé dans l'Ouest, Jack connaît les saisons, les marées et les pistes mieux que personne.",
      en: 'Born and raised in the West, Jack knows the seasons, the tides and the back roads better than anyone.',
    },
  },
  {
    icon: 'shield',
    title: { fr: 'Sûr & expérimenté', en: 'Safe & experienced' },
    text: {
      fr: "Deux décennies au volant d'un 4x4, une assurance complète et un réseau éprouvé de lodges et de contacts de confiance.",
      en: 'Two decades behind the wheel of a 4x4, full insurance, and a deep network of trusted lodges and contacts.',
    },
  },
  {
    icon: 'tailor',
    title: { fr: 'Toujours sur mesure', en: 'Tailor-made, always' },
    text: {
      fr: "Chaque itinéraire part d'une page blanche et de vos envies. Pas de groupes figés, pas de programme imposé.",
      en: 'Every itinerary starts from a blank page and your wishlist. No fixed groups, no rushed schedules.',
    },
  },
  {
    icon: 'direct',
    title: { fr: 'Ligne directe', en: 'Direct line' },
    text: {
      fr: 'Vous échangez avec Jack lui-même, en français ou en anglais, avant, pendant et après le voyage. Aucun intermédiaire.',
      en: 'Speak with Jack himself in English or French, before, during and after your journey. No middlemen.',
    },
  },
];
