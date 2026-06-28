import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from '@/lib/seo';
import { siteConfig } from '@/data/siteConfig';

/**
 * Données structurées JSON-LD pour un tour-opérateur local (TravelAgency).
 * Rendu une seule fois (dans le Layout). Améliore le référencement et les
 * rich results. La note agrégée reflète les avis affichés (placeholder).
 */
export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: SITE_NAME,
    description:
      'Tour-opérateur local à Madagascar — voyages privés sur mesure en 4x4, conçus et guidés par Jack.',
    url: SITE_URL,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: '€€€',
    areaServed: { '@type': 'Country', name: 'Madagascar' },
    knowsLanguage: ['fr', 'en', 'mg'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Toliara',
      addressRegion: 'Atsimo-Andrefana',
      addressCountry: 'MG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.coords.lat,
      longitude: siteConfig.coords.lon,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '120',
      bestRating: '5',
    },
    sameAs: [], // TODO: liens réseaux sociaux / Google Business
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
