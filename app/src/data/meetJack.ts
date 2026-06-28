import type { MeetJackContent } from '@/types';

/** Contenu de la section « Meet Jack ». */
export const meetJack: MeetJackContent = {
  overline: { fr: 'Rencontrez Jack', en: 'Meet Jack' },
  locationTag: 'Jack · Toliara, Madagascar',
  image: '/images/team/jack-portrait.svg',
  imageAlt: {
    fr: 'Jack, guide local et chauffeur 4x4, devant son Land Cruiser à Madagascar',
    en: 'Jack, local guide and 4x4 driver, in front of his Land Cruiser in Madagascar',
  },
  quote: {
    fr: '« Je roule sur ces routes comme si j’emmenais ma propre famille. »',
    en: '“I drive these roads as if I were taking my own family along them.”',
  },
  paragraphs: [
    {
      fr: "Jack a grandi sur la côte ouest de Madagascar et guide des voyageurs du monde entier à travers l'île depuis plus de quinze ans. Il parle français et anglais, conduit lui-même son Land Cruiser et planifie chaque voyage dès le premier message.",
      en: 'Jack grew up on the west coast of Madagascar and has been guiding international travellers across the island for over fifteen years. He speaks English and French, drives his own Land Cruiser, and plans every journey from the very first message.',
    },
    {
      fr: "Sa spécialité, c'est l'Ouest et le Sud-Ouest — les baobabs, les Tsingy, la longue route rouge et le rythme paisible de la côte du canal du Mozambique.",
      en: 'His specialty is the West and Southwest — the baobabs, the Tsingy, the long red roads, and the slow rhythm of the Mozambique Channel coast.',
    },
  ],
};
