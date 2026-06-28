import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';

import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Logo from '@/components/layout/Logo';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { navItems } from '@/data/navigation';
import { buildWhatsAppUrl } from '@/lib/contact';
import { trackWhatsAppClick } from '@/lib/analytics';
import { useScrolled } from '@/hooks/useScrolled';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { useHeaderMode } from '@/context/HeaderModeContext';
import { cn } from '@/lib/utils';

/**
 * En-tête du site. Deux modes :
 * - `solid`   : fond crème (pages de contenu).
 * - `overlay` : transparent sur hero sombre, devient crème au scroll (Lot 3+).
 */
export default function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(8);
  const { mode } = useHeaderMode();
  const reduce = useReducedMotion();
  useLockBodyScroll(menuOpen);

  // Transparent uniquement en mode overlay, en haut de page, menu fermé.
  const overlay = mode === 'overlay' && !scrolled && !menuOpen;

  // Menu mobile : Échap ferme + focus déplacé dans le panneau à l'ouverture.
  useEffect(() => {
    if (!menuOpen) return;
    document.getElementById('mobile-menu')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-body-sm transition-colors',
      isActive
        ? 'text-amber-500'
        : overlay
          ? 'text-paper/80 hover:text-paper'
          : 'text-ink-600 hover:text-ink-900',
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
        overlay
          ? 'bg-transparent'
          : 'bg-cream-100/95 backdrop-blur supports-[backdrop-filter]:bg-cream-100/80',
        !overlay && (scrolled ? 'shadow-sm' : 'border-b border-sand-300'),
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Logo onDark={overlay} />

        {/* Navigation desktop */}
        <nav aria-label={t('nav.home')} className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.key}>
                <NavLink to={item.path} end={item.path === '/'} className={navLinkClasses}>
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageSwitcher className="hidden sm:flex" onDark={overlay} />
          <Button
            href={buildWhatsAppUrl()}
            variant="primary"
            size="sm"
            iconLeft={<MessageCircle size={16} aria-hidden="true" />}
            className="hidden sm:inline-flex"
            onClick={() => trackWhatsAppClick('header')}
          >
            {t('cta.whatsapp')}
          </Button>

          {/* Bouton menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('menu.close') : t('menu.open')}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-md lg:hidden',
              overlay ? 'text-paper' : 'text-ink-900',
            )}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t('menu.open')}
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-20 z-30 overflow-y-auto bg-cream-100 outline-none lg:hidden"
          >
            <Container className="flex min-h-full flex-col py-8">
            <nav aria-label={t('menu.open')} className="flex-1">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'block rounded-md py-3 font-serif text-h2',
                          isActive ? 'text-amber-500' : 'text-ink-900',
                        )
                      }
                    >
                      {t(`nav.${item.key}`)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 flex items-center justify-between border-t border-sand-300 pt-6">
              <LanguageSwitcher />
              <Button
                href={buildWhatsAppUrl()}
                variant="primary"
                iconLeft={<MessageCircle size={16} aria-hidden="true" />}
                onClick={() => trackWhatsAppClick('header_mobile')}
              >
                {t('cta.whatsapp')}
              </Button>
            </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
