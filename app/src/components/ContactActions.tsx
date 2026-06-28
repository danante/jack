import { MessageCircle, Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/ui/Button';
import { useLocale } from '@/hooks/useLocale';
import { buildWhatsAppUrl, mailtoUrl, telUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick, trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface ContactActionsProps {
  /** Identifiant de la source pour le tracking (ex. 'contact_page'). */
  source: string;
  /** Message WhatsApp pré-rempli (par défaut : demande générale). */
  message?: string;
  layout?: 'row' | 'stack';
  className?: string;
}

/** Trio d'actions de contact réutilisable : WhatsApp (priorité) · Email · Téléphone. */
export default function ContactActions({
  source,
  message,
  layout = 'row',
  className,
}: ContactActionsProps) {
  const { t } = useTranslation();
  const { lang } = useLocale();
  const waMessage = message ?? whatsappMessages.general(lang);

  return (
    <div
      className={cn(
        'flex gap-3',
        layout === 'stack' ? 'flex-col' : 'flex-col sm:flex-row sm:flex-wrap',
        className,
      )}
    >
      <Button
        href={buildWhatsAppUrl(waMessage)}
        variant="primary"
        iconLeft={<MessageCircle size={18} aria-hidden="true" />}
        onClick={() => trackWhatsAppClick(source, 'general')}
      >
        {t('cta.whatsapp')}
      </Button>
      <Button
        href={mailtoUrl()}
        variant="outline"
        iconLeft={<Mail size={18} aria-hidden="true" />}
        onClick={() => trackEvent('email_click', { source })}
      >
        {t('cta.email')}
      </Button>
      <Button
        href={telUrl()}
        variant="outline"
        iconLeft={<Phone size={18} aria-hidden="true" />}
        onClick={() => trackEvent('phone_click', { source })}
      >
        {t('cta.call')}
      </Button>
    </div>
  );
}
