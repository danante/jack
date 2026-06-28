import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Logo from '@/components/layout/Logo';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { navItems } from '@/data/navigation';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, telUrl } from '@/lib/contact';
import { trackWhatsAppClick, trackEvent } from '@/lib/analytics';

/** Pied de page — 4 colonnes (marque · explorer · joindre · planifier). */
export default function Footer() {
  const { t } = useTranslation();
  const exploreItems = navItems.filter((item) => item.key !== 'home');

  return (
    <footer className="bg-forest-900 text-paper">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Marque */}
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-xs text-body-sm text-paper/70">{t('footer.tagline')}</p>
            <LanguageSwitcher onDark className="mt-6" />
          </div>

          {/* Explorer */}
          <nav aria-label={t('footer.explore')}>
            <p className="text-overline uppercase text-paper/50">{t('footer.explore')}</p>
            <ul className="mt-4 flex flex-col gap-3">
              {exploreItems.map((item) => (
                <li key={item.key}>
                  <NavLink
                    to={item.path}
                    className="text-body-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {t(`nav.${item.key}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Joindre Jack */}
          <div>
            <p className="text-overline uppercase text-paper/50">{t('footer.reach')}</p>
            <ul className="mt-4 flex flex-col gap-3 text-body-sm text-paper/70">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('footer')}
                  className="inline-flex items-center gap-2 transition-colors hover:text-paper"
                >
                  <MessageCircle size={16} className="text-amber-500" aria-hidden="true" />
                  WhatsApp {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-paper"
                >
                  <Mail size={16} className="text-amber-500" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={telUrl()}
                  onClick={() => trackEvent('phone_click', { source: 'footer' })}
                  className="inline-flex items-center gap-2 transition-colors hover:text-paper"
                >
                  <Phone size={16} className="text-amber-500" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-amber-500" aria-hidden="true" />
                {siteConfig.location}
              </li>
            </ul>
          </div>

          {/* Planifier avec Jack */}
          <div>
            <p className="text-overline uppercase text-paper/50">{t('footer.plan')}</p>
            <p className="mt-4 text-body-sm text-paper/70">{t('footer.planText')}</p>
            <Button
              href={buildWhatsAppUrl()}
              variant="primary"
              size="sm"
              iconLeft={<MessageCircle size={16} aria-hidden="true" />}
              className="mt-5"
              onClick={() => trackWhatsAppClick('footer_cta')}
            >
              {t('footer.startConversation')}
            </Button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/15 pt-6 text-body-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.rights')}</p>
          <p>
            Lat {siteConfig.coords.lat} · Lon {siteConfig.coords.lon}
          </p>
        </div>
      </Container>
    </footer>
  );
}
