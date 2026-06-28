import { Helmet } from 'react-helmet-async';
import { useLocale } from '@/hooks/useLocale';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from '@/lib/seo';
import type { Localized } from '@/types';

interface SeoProps {
  title: Localized;
  description: Localized;
  /** Chemin de la page (pour canonical / og:url). */
  path?: string;
  image?: string;
  noindex?: boolean;
}

/** Gère les balises <head> par page : title, description, canonical, OG, Twitter. */
export default function Seo({ title, description, path = '/', image, noindex = false }: SeoProps) {
  const { lang, tx } = useLocale();
  const t = tx(title);
  const d = tx(description);
  const url = `${SITE_URL}${path}`;
  const img = `${SITE_URL}${image ?? DEFAULT_OG_IMAGE}`;

  return (
    <Helmet>
      <html lang={lang} />
      <title>{t}</title>
      <meta name="description" content={d} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content={lang === 'fr' ? 'fr_FR' : 'en_US'} />
      <meta property="og:locale:alternate" content={lang === 'fr' ? 'en_US' : 'fr_FR'} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t} />
      <meta name="twitter:description" content={d} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  );
}
