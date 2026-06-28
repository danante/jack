import { MessageCircle, Check } from 'lucide-react';
import { useOverlayHeader } from '@/context/HeaderModeContext';
import Seo from '@/components/Seo';
import { seo } from '@/data/seo';
import PageHero from '@/components/sections/PageHero';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import TourRow from '@/components/cards/TourRow';
import { useLocale } from '@/hooks/useLocale';
import { buildWhatsAppUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick } from '@/lib/analytics';
import { media } from '@/lib/media';
import { pages } from '@/data/pages';
import { home } from '@/data/home';
import { useContent } from '@/context/ContentContext';

export default function Tours() {
  useOverlayHeader();
  const { lang, tx } = useLocale();
  const { tours } = useContent();
  const h = pages.tours.hero;
  const ct = pages.tours.customTrip;

  return (
    <>
      <Seo title={seo.tours.title} description={seo.tours.description} path="/tours" />
      <PageHero overline={tx(h.overline)} title={tx(h.title)} subtitle={tx(h.subtitle)} />
      <Section tone="cream">
        <Container>
          <div className="flex flex-col gap-8">
            {tours.map((tour, i) => (
              <TourRow key={tour.slug} tour={tour} reverse={i % 2 === 1} />
            ))}

            {/* Voyage 100 % sur mesure */}
            <Card padding="lg" tone="light">
              <div className="grid gap-8 md:grid-cols-2 md:items-center">
                <div>
                  <p className="text-overline uppercase text-ink-400">{tx(ct.badges)}</p>
                  <h3 className="mt-2 font-serif text-h2 text-ink-900">{tx(ct.title)}</h3>
                  <p className="mt-2 text-body-sm text-ink-600">{tx(ct.text)}</p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {ct.points.map((p) => (
                      <li
                        key={tx(p)}
                        className="flex items-center gap-2 text-body-sm text-ink-600"
                      >
                        <Check size={15} className="shrink-0 text-amber-500" aria-hidden="true" />
                        {tx(p)}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sand-300 pt-5">
                    <p className="text-body-sm text-ink-600">{tx(ct.priceLabel)}</p>
                    <Button
                      href={buildWhatsAppUrl(whatsappMessages.custom(lang))}
                      variant="primary"
                      size="sm"
                      iconLeft={<MessageCircle size={16} aria-hidden="true" />}
                      onClick={() => trackWhatsAppClick('tours_custom', 'custom')}
                    >
                      {tx(home.journeys.enquire)}
                    </Button>
                  </div>
                </div>
                <div className="relative hidden aspect-[4/3] overflow-hidden rounded-lg md:block">
                  <img
                    src={media.fleet}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={800}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
