import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { buildWhatsAppUrl } from '@/lib/contact';
import { trackWhatsAppClick } from '@/lib/analytics';

/**
 * Bouton WhatsApp flottant — persistant sur toutes les pages.
 * Seul élément à utiliser le vert WhatsApp (les CTA inline restent ambre).
 */
export default function FloatingWhatsApp() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  const button = (
    <Button
      href={buildWhatsAppUrl()}
      variant="whatsapp"
      size="lg"
      iconLeft={<MessageCircle size={20} aria-hidden="true" />}
      className="shadow-lg"
      aria-label={t('cta.floating')}
      onClick={() => trackWhatsAppClick('floating', 'general')}
    >
      <span className="hidden sm:inline">{t('cta.floating')}</span>
    </Button>
  );

  if (reduce) {
    return <div className="fixed bottom-5 right-5 z-50">{button}</div>;
  }

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-50"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {button}
    </motion.div>
  );
}
