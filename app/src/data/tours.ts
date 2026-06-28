import type { Tour } from '@/types';

/** Circuits signature (points de départ 100 % personnalisables). */
export const tours: Tour[] = [
  {
    slug: 'western-expedition',
    image: '/images/tours/western-expedition.svg',
    durationDays: 12,
    priceFrom: 2950,
    travellers: { fr: '2 à 6 voyageurs', en: '2–6 travellers' },
    title: { fr: "L'Expédition de l'Ouest", en: 'The Western Expedition' },
    summary: {
      fr: "D'Antananarivo aux Tsingy, les baobabs au coucher du soleil, Kirindy de nuit, jusqu'au canal du Mozambique.",
      en: 'Antananarivo to the Tsingy, baobabs at sunset, Kirindy by night, ending on the Mozambique Channel.',
    },
    highlights: [
      { fr: 'Tsingy de Bemaraha', en: 'Tsingy de Bemaraha' },
      { fr: 'Allée des Baobabs', en: 'Avenue of the Baobabs' },
      { fr: 'Réserve de Kirindy', en: 'Kirindy Reserve' },
      { fr: 'Plage de Morondava', en: 'Morondava beach' },
    ],
  },
  {
    slug: 'southern-journey',
    image: '/images/tours/southern-journey.svg',
    durationDays: 10,
    priceFrom: 2400,
    travellers: { fr: '2 à 6 voyageurs', en: '2–6 travellers' },
    title: { fr: 'Le Voyage du Sud', en: 'Southern Journey' },
    summary: {
      fr: "Des hautes terres à la côte sud-ouest — pics de granite, canyons de l'Isalo, réserves de lémuriens et voile en pirogue à Anakao.",
      en: 'Highlands to the southwest coast — granite peaks, Isalo canyons, lemur reserves and pirogue sailing in Anakao.',
    },
    highlights: [
      { fr: "Réserve d'Anja", en: 'Anja Reserve' },
      { fr: "Parc national de l'Isalo", en: 'Isalo National Park' },
      { fr: "Mangroves d'Ifaty", en: 'Ifaty mangroves' },
      { fr: "Lagon d'Anakao", en: 'Anakao lagoon' },
    ],
  },
  {
    slug: 'quiet-coast-honeymoon',
    image: '/images/tours/quiet-coast-honeymoon.svg',
    durationDays: 8,
    priceFrom: 3200,
    travellers: { fr: 'En couple', en: 'Couples' },
    title: { fr: 'Lune de miel Côte Tranquille', en: 'Quiet Coast Honeymoon' },
    summary: {
      fr: 'Un itinéraire plus doux à deux — lodges de charme, dîners privés sur le sable et snorkeling sur la barrière de corail.',
      en: 'A slower itinerary for two — boutique lodges, private dinners on the sand, and snorkelling on the barrier reef.',
    },
    highlights: [
      { fr: 'Séjours boutique à Anakao', en: 'Anakao boutique stays' },
      { fr: 'Snorkeling sur le récif', en: 'Coral reef snorkel' },
      { fr: 'Dîner privé en pirogue', en: 'Private pirogue dinner' },
      { fr: 'Spa & journées calmes', en: 'Spa & quiet days' },
    ],
  },
  {
    slug: 'photographers-safari',
    image: '/images/tours/photographers-safari.svg',
    durationDays: 14,
    priceFrom: 3650,
    travellers: { fr: 'Petits groupes · max 4', en: 'Small groups · max 4' },
    title: { fr: 'Safari Photographe', en: "Photographer's Safari" },
    summary: {
      fr: "Construit autour des heures dorées — Jack cale chaque étape sur la lumière. Faune, paysages et portraits culturels.",
      en: 'Built around golden hours — Jack times every stop for the light. Wildlife, landscape and cultural portraits.',
    },
    highlights: [
      { fr: 'Baobabs au lever du soleil', en: 'Sunrise baobabs' },
      { fr: 'Portraits de lémuriens', en: 'Lemur portraits' },
      { fr: 'Villages de pêcheurs vezo', en: 'Vezo fishing villages' },
      { fr: "Tsingy vus d'en haut", en: 'Tsingy from above' },
    ],
  },
  {
    slug: 'family-discovery',
    image: '/images/tours/family-discovery.svg',
    durationDays: 9,
    priceFrom: 2100,
    travellers: { fr: 'Familles', en: 'Families' },
    title: { fr: 'Découverte en Famille', en: 'Family Discovery' },
    summary: {
      fr: "Un itinéraire au rythme des enfants — rencontres avec les lémuriens, journées plage, traversées de rivière et vraie aventure en 4x4.",
      en: 'An itinerary paced for kids — lemur encounters, beach days, river crossings and a real 4x4 adventure.',
    },
    highlights: [
      { fr: 'Visites de parcs à lémuriens', en: 'Lemur park visits' },
      { fr: 'Journées plage & lagon', en: 'Beach + lagoon days' },
      { fr: 'Cuisine avec les locaux', en: 'Cooking with locals' },
      { fr: "Randonnées douces dans l'Isalo", en: 'Soft hikes in Isalo' },
    ],
  },
];
