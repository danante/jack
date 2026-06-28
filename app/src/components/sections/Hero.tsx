import { MessageCircle, ChevronDown } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { AccentTitleText } from '@/components/ui/SectionHeader';
import { useLocale } from '@/hooks/useLocale';
import { buildWhatsAppUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick } from '@/lib/analytics';
import { media } from '@/lib/media';
import { home } from '@/data/home';

/** Hero plein écran. Fond = bloc visuel placeholder (image/vidéo réelle à venir). */
export default function Hero() {
  const { lang, tx } = useLocale();
  const h = home.hero;

  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-forest-900">
      {/* Visuel de fond (placeholder local — remplacer par image/vidéo réelle). */}
      <img
        src={media.hero}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        width={1600}
        height={1000}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-forest-900 via-forest-900/55 to-forest-900/35"
      />

      <Container className="py-28">
        <div className="max-w-3xl">
          <p className="text-overline uppercase text-amber-500">{tx(h.overline)}</p>
          <h1 className="mt-5 text-display-xl text-paper">
            <AccentTitleText value={h.title} />
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-paper/80">{tx(h.subtitle)}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              href={buildWhatsAppUrl(whatsappMessages.general(lang))}
              variant="primary"
              size="lg"
              iconLeft={<MessageCircle size={18} aria-hidden="true" />}
              onClick={() => trackWhatsAppClick('hero', 'general')}
            >
              {tx(h.ctaPrimary)}
            </Button>
            <Button to="/tours" variant="outline-light" size="lg">
              {tx(h.ctaSecondary)}
            </Button>
          </div>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-6 flex justify-center text-paper/40"
      >
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
