import type { Stat } from '@/types';

/** Statistiques de réassurance affichées dans la trust bar. */
export const stats: Stat[] = [
  { value: '15+', label: { fr: 'Ans sur la route', en: 'Years on the road' } },
  { value: '120+', label: { fr: 'Voyages sur mesure', en: 'Tailored journeys' } },
  { value: 'EN · FR', label: { fr: 'Parlées par Jack', en: 'Spoken by Jack' } },
  { value: '1-to-1', label: { fr: 'Sans agence', en: 'Planning, no agency' } },
];
