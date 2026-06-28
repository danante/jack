import { MessageCircle } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useLocale } from '@/hooks/useLocale';
import { buildWhatsAppUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick } from '@/lib/analytics';
import { meetJack } from '@/data/meetJack';
import { home } from '@/data/home';

/** Section « Meet Jack » — portrait + citation + parcours (fond sombre). */
export default function MeetJack() {
  const { lang, tx } = useLocale();
  const m = meetJack;
  const cta = home.meetJack;

  return (
    <Section tone="dark">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Portrait (bloc visuel placeholder) */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg sm:max-w-md lg:max-w-none">
            {m.image ? (
              <img
                src={m.image}
                alt={m.imageAlt ? tx(m.imageAlt) : 'Jack'}
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div
                className="absolute inset-0 bg-linear-to-br from-amber-700/40 via-forest-800 to-forest-900"
                aria-hidden="true"
              />
            )}
            <div className="absolute bottom-3 left-3">
              <Badge tone="onImage">{m.locationTag}</Badge>
            </div>
          </div>

          {/* Texte */}
          <div>
            <p className="text-overline uppercase text-amber-500">{tx(m.overline)}</p>
            <blockquote className="mt-5 font-serif text-display-lg text-paper">
              {tx(m.quote)}
            </blockquote>
            {m.paragraphs.map((p, i) => (
              <p key={i} className="mt-5 text-body text-paper/70">
                {tx(p)}
              </p>
            ))}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/about" variant="light">
                {tx(cta.readStory)}
              </Button>
              <Button
                href={buildWhatsAppUrl(whatsappMessages.general(lang))}
                variant="outline-light"
                iconLeft={<MessageCircle size={16} aria-hidden="true" />}
                onClick={() => trackWhatsAppClick('meet_jack', 'general')}
              >
                {tx(cta.sayHello)}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
