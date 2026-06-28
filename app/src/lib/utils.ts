/**
 * Concatène des classes conditionnelles (alternative légère à clsx).
 * Ex. cn('btn', isActive && 'btn--active', undefined)
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Formate un prix en euros, sans décimales, selon la langue. */
export function formatPrice(amount: number, lang: 'fr' | 'en'): string {
  return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}
