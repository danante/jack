import { useTranslation } from 'react-i18next';
import Container from '@/components/ui/Container';

interface PagePlaceholderProps {
  /** Clé i18n sous `pages.<pageKey>` */
  pageKey: string;
}

/**
 * Gabarit de page provisoire (Lot 1) — affiche overline + titre + texte d'attente.
 * Sera remplacé par les sections réelles aux Lots 3–4.
 */
export default function PagePlaceholder({ pageKey }: PagePlaceholderProps) {
  const { t } = useTranslation();

  return (
    <Container className="py-20 lg:py-28">
      <p className="text-overline text-amber-500">{t(`pages.${pageKey}.overline`)}</p>
      <h1 className="mt-3 max-w-3xl text-display-lg">{t(`pages.${pageKey}.title`)}</h1>
      <p className="mt-6 max-w-2xl text-body-lg text-ink-600">
        {t(`pages.${pageKey}.placeholder`)}
      </p>
    </Container>
  );
}
