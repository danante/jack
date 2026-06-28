import type { AccentTitle, Localized } from '@/types';

/**
 * Copie (chrome) des sections de la page d'accueil — bilingue FR/EN.
 * Les listes (destinations, circuits, avis...) vivent dans leurs propres fichiers.
 */
export const home = {
  hero: {
    overline: {
      fr: 'Voyages sur mesure à Madagascar · Depuis 2013',
      en: 'Tailor-made journeys in Madagascar · Since 2013',
    } as Localized,
    title: {
      lead: { fr: 'Le Madagascar que', en: 'The Madagascar most' },
      accent: { fr: 'peu de voyageurs', en: 'travellers' },
      trail: { fr: 'voient.', en: 'never see.' },
    } as AccentTitle,
    subtitle: {
      fr: "Des expéditions privées en 4x4, conçues et guidées par Jack — expert local de l'Ouest et du Sud-Ouest. Baobabs au crépuscule, lémuriens à l'aube, et ce luxe tranquille qui ne s'invente qu'en connaissant la route par cœur.",
      en: 'Private 4x4 expeditions, designed and guided by Jack — a local expert in the West and Southwest. Baobabs at dusk, lemurs at dawn, and the kind of quiet luxury that only comes from knowing the road by heart.',
    } as Localized,
    ctaPrimary: { fr: 'Planifier sur WhatsApp', en: 'Start planning on WhatsApp' } as Localized,
    ctaSecondary: { fr: 'Voir les circuits', en: 'View signature journeys' } as Localized,
  },

  why: {
    overline: { fr: 'Pourquoi voyager avec Jack', en: 'Why travel with Jack' } as Localized,
    title: {
      lead: { fr: 'Un chauffeur. Un planificateur.', en: 'One driver. One planner.' },
      accent: { fr: 'Un pays qu’il appelle maison.', en: 'One country he calls home.' },
      trail: { fr: '', en: '' },
    } as AccentTitle,
    intro: {
      fr: "Pas de centre d'appel, pas de sous-traitant. Une seule personne planifie votre voyage et vous accompagne au volant — chaque kilomètre, chaque coucher de soleil, chaque tasse de thé dans un village.",
      en: 'No call center, no sub-contractor. One person plans your trip and drives you the whole way — every kilometre, every sunset, every cup of tea in a village along the road.',
    } as Localized,
  },

  destinations: {
    overline: { fr: 'Destinations phares', en: 'Featured destinations' } as Localized,
    title: {
      lead: { fr: 'Les plus beaux coins de Madagascar,', en: "Madagascar's" },
      accent: { fr: 'en un seul voyage.', en: 'finest corners,' },
      trail: { fr: '', en: 'in one journey.' },
    } as AccentTitle,
    seeAll: { fr: 'Toutes les destinations', en: 'All destinations' } as Localized,
  },

  journeys: {
    overline: { fr: 'Circuits signature', en: 'Signature journeys' } as Localized,
    title: {
      lead: { fr: 'Trois façons de', en: 'Three ways to' },
      accent: { fr: 'commencer.', en: 'begin.' },
      trail: {
        fr: 'Chacune entièrement modulable.',
        en: 'Every one of them adjustable.',
      },
    } as AccentTitle,
    intro: {
      fr: 'Ce sont des points de départ, pas des forfaits. Dites à Jack ce qui vous fait vibrer, et l’itinéraire se plie à vos envies.',
      en: 'These are starting points, not packages. Tell Jack what moves you and the itinerary bends to fit.',
    } as Localized,
    seeAll: { fr: 'Voir tous les circuits', en: 'See all journeys' } as Localized,
    enquire: { fr: 'Demander sur WhatsApp', en: 'Enquire on WhatsApp' } as Localized,
    priceFrom: { fr: 'à partir de', en: 'from' } as Localized,
    perPerson: { fr: '/ pers.', en: '/ pp' } as Localized,
    daysUnit: { fr: 'jours', en: 'days' } as Localized,
  },

  testimonials: {
    overline: { fr: 'Ce qu’en disent les voyageurs', en: 'What travellers say' } as Localized,
    title: {
      lead: { fr: 'Des voyages cinq étoiles,', en: 'Five-star journeys,' },
      accent: { fr: 'gravés pour la vie.', en: 'remembered for life.' },
      trail: { fr: '', en: '' },
    } as AccentTitle,
    seeAll: { fr: 'Tous les avis', en: 'All reviews' } as Localized,
  },

  meetJack: {
    readStory: { fr: "Lire l'histoire de Jack", en: "Read Jack's story" } as Localized,
    sayHello: { fr: 'Dire bonjour', en: 'Say hello' } as Localized,
  },

  finalCta: {
    overline: { fr: 'Commençons à discuter', en: 'Begin a conversation' } as Localized,
    title: {
      fr: 'Dites à Jack ce qui vous fait vibrer. Il imagine le reste.',
      en: "Tell Jack what moves you. He'll design the rest.",
    } as Localized,
    subtitle: {
      fr: 'Un simple message suffit. Jack répond personnellement, en général en quelques heures, en français ou en anglais.',
      en: 'A quick message is all it takes. Jack replies personally — usually within a few hours, in English or French.',
    } as Localized,
    button: { fr: 'Écrire à Jack maintenant', en: 'WhatsApp Jack now' } as Localized,
  },
};
