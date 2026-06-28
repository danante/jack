import type { Destination } from '@/types';

/**
 * Destinations phares. `image` volontairement omis pour l'instant (pas de
 * Cloudinary) → l'`ImageCard` affiche un bloc visuel de repli.
 */
export const destinations: Destination[] = [
  {
    slug: 'avenue-baobabs',
    image: '/images/destinations/avenue-baobabs.svg',
    featured: true,
    photos: 12,
    region: { fr: 'Ouest de Madagascar', en: 'Western Madagascar' },
    name: { fr: 'Allée des Baobabs', en: 'Avenue of the Baobabs' },
    summary: {
      fr: 'Coucher de soleil parmi des géants centenaires près de Morondava.',
      en: 'Sunset among centuries-old giants near Morondava.',
    },
  },
  {
    slug: 'tsingy-bemaraha',
    image: '/images/destinations/tsingy-bemaraha.svg',
    photos: 8,
    region: { fr: 'Ouest · UNESCO', en: 'West Coast · UNESCO' },
    name: { fr: 'Tsingy de Bemaraha', en: 'Tsingy de Bemaraha' },
    summary: {
      fr: 'Une cathédrale de pierre classée au patrimoine mondial.',
      en: 'A cathedral of stone, a UNESCO World Heritage site.',
    },
  },
  {
    slug: 'anakao',
    image: '/images/destinations/anakao.svg',
    photos: 9,
    region: { fr: 'Côte Sud-Ouest', en: 'Southwest Coast' },
    name: { fr: 'Anakao & la côte sud-ouest', en: 'Anakao & the Southwest Coast' },
    summary: {
      fr: 'Lagons turquoise, villages vezo et voile en pirogue.',
      en: 'Turquoise lagoons, Vezo villages and pirogue sailing.',
    },
  },
  {
    slug: 'isalo',
    image: '/images/destinations/isalo.svg',
    photos: 10,
    region: { fr: 'Hautes terres du Sud', en: 'Southern Highlands' },
    name: { fr: "Parc national de l'Isalo", en: 'Isalo National Park' },
    summary: {
      fr: 'Canyons gravés, piscines naturelles et paysages lunaires.',
      en: 'Carved canyons, natural pools and lunar landscapes.',
    },
  },
];
