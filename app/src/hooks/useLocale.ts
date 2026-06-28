import { useTranslation } from 'react-i18next';
import type { Localized } from '@/types';

export type Lang = 'fr' | 'en';

/**
 * Donne la langue active et une fonction `tx` pour résoudre un champ `Localized`.
 * Ex. const { lang, tx } = useLocale(); tx(item.title)
 */
export function useLocale() {
  const { i18n } = useTranslation();
  const lang: Lang = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';
  const tx = (value: Localized): string => value[lang];
  return { lang, tx };
}
