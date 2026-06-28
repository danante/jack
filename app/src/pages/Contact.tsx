import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { useOverlayHeader } from '@/context/HeaderModeContext';
import Seo from '@/components/Seo';
import { seo } from '@/data/seo';
import PageHero from '@/components/sections/PageHero';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import ContactActions from '@/components/ContactActions';
import ContactForm from '@/components/cards/ContactForm';
import { useLocale } from '@/hooks/useLocale';
import { buildWhatsAppUrl, mailtoUrl, telUrl, contact } from '@/lib/contact';
import { trackWhatsAppClick, trackEvent } from '@/lib/analytics';
import { pages } from '@/data/pages';

export default function Contact() {
  useOverlayHeader();
  const { tx } = useLocale();
  const c = pages.contact;

  return (
    <>
      <Seo title={seo.contact.title} description={seo.contact.description} path="/contact" />
      <PageHero overline={tx(c.hero.overline)} title={tx(c.hero.title)} subtitle={tx(c.hero.subtitle)} />

      <Section tone="cream">
        <Container>
          {/* Actions rapides */}
          <ContactActions source="contact_quick" className="mb-14" />

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Lignes directes */}
            <div>
              <p className="text-overline uppercase text-amber-500">{tx(c.directLinesTitle)}</p>
              <ul className="mt-6 flex flex-col gap-6">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
                    <MessageCircle size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-overline uppercase text-ink-400">{tx(c.fastest)}</span>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('contact_direct')}
                      className="font-serif text-h3 text-ink-900 transition-colors hover:text-amber-600"
                    >
                      {contact.whatsappDisplay}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-overline uppercase text-ink-400">{tx(c.emailLabel)}</span>
                    <a
                      href={mailtoUrl()}
                      onClick={() => trackEvent('email_click', { source: 'contact_direct' })}
                      className="font-serif text-h3 text-ink-900 transition-colors hover:text-amber-600"
                    >
                      {contact.email}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-overline uppercase text-ink-400">{tx(c.phoneLabel)}</span>
                    <a
                      href={telUrl()}
                      onClick={() => trackEvent('phone_click', { source: 'contact_direct' })}
                      className="font-serif text-h3 text-ink-900 transition-colors hover:text-amber-600"
                    >
                      {contact.phone}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-overline uppercase text-ink-400">{tx(c.basedLabel)}</span>
                    <span className="font-serif text-h3 text-ink-900">{contact.location}</span>
                  </span>
                </li>
              </ul>

              <Card tone="light" padding="lg" className="mt-8">
                <p className="text-overline uppercase text-amber-500">{tx(c.bestTimeTitle)}</p>
                <p className="mt-3 text-body-sm text-ink-600">{tx(c.bestTimeText)}</p>
              </Card>
            </div>

            {/* Formulaire */}
            <ContactForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
