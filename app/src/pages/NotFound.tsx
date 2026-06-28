import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Container from '@/components/ui/Container';
import Seo from '@/components/Seo';
import { seo } from '@/data/seo';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <Container className="py-24 lg:py-32">
      <Seo title={seo.notFound.title} description={seo.notFound.description} noindex />
      <p className="text-overline text-amber-500">{t('pages.notFound.overline')}</p>
      <h1 className="mt-3 text-display-lg">{t('pages.notFound.title')}</h1>
      <p className="mt-6 max-w-xl text-body-lg text-ink-600">{t('pages.notFound.placeholder')}</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-body-sm font-semibold text-paper transition-colors hover:bg-amber-600"
      >
        {t('pages.notFound.back')}
      </Link>
    </Container>
  );
}
