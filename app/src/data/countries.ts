import type { Country } from '@/types';

/** Pays d'origine des voyageurs de Jack (preuve de clientèle internationale). */
export const countries: Country[] = [
  { code: 'FR', flag: '🇫🇷', name: { fr: 'France', en: 'France' } },
  { code: 'BE', flag: '🇧🇪', name: { fr: 'Belgique', en: 'Belgium' } },
  { code: 'CH', flag: '🇨🇭', name: { fr: 'Suisse', en: 'Switzerland' } },
  { code: 'CA', flag: '🇨🇦', name: { fr: 'Canada', en: 'Canada' } },
  { code: 'US', flag: '🇺🇸', name: { fr: 'États-Unis', en: 'United States' } },
  { code: 'DE', flag: '🇩🇪', name: { fr: 'Allemagne', en: 'Germany' } },
  { code: 'AU', flag: '🇦🇺', name: { fr: 'Australie', en: 'Australia' } },
];
