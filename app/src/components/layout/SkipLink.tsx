import { useTranslation } from 'react-i18next';

/** Lien d'évitement clavier vers le contenu principal (accessibilité). */
export default function SkipLink() {
  const { t } = useTranslation();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-body-sm focus:text-paper"
    >
      {t('a11y.skip')}
    </a>
  );
}
