import { useState } from 'react';
import { Send } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import { useLocale } from '@/hooks/useLocale';
import { buildWhatsAppUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick } from '@/lib/analytics';
import { pages } from '@/data/pages';

const TRAVELLER_OPTIONS = ['1', '2', '3', '4', '5', '6+'];

/**
 * Formulaire de contact — compose un message et l'ouvre dans WhatsApp.
 * Aucun backend : pas de Supabase, pas d'envoi serveur (conforme aux consignes).
 */
export default function ContactForm() {
  const { lang, tx } = useLocale();
  const f = pages.contact.form;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [dates, setDates] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = whatsappMessages.quote(lang, { name, email, travellers, dates, message });
    trackWhatsAppClick('contact_form', 'quote');
    window.open(buildWhatsAppUrl(body), '_blank', 'noopener,noreferrer');
  };

  return (
    <Card padding="lg">
      <p className="text-overline uppercase text-amber-500">{tx(f.eyebrow)}</p>
      <h2 className="mt-2 font-serif text-h2 text-ink-900">{tx(f.title)}</h2>

      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label={tx(f.name)} htmlFor="cf-name">
            <Input
              id="cf-name"
              name="name"
              required
              aria-required="true"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={tx(f.namePlaceholder)}
            />
          </FormField>
          <FormField label={tx(f.email)} htmlFor="cf-email">
            <Input
              id="cf-email"
              name="email"
              type="email"
              required
              aria-required="true"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={tx(f.emailPlaceholder)}
            />
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label={tx(f.travellers)} htmlFor="cf-travellers">
            <Select
              id="cf-travellers"
              name="travellers"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
            >
              {TRAVELLER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label={tx(f.dates)} htmlFor="cf-dates">
            <Input
              id="cf-dates"
              name="dates"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              placeholder={tx(f.datesPlaceholder)}
            />
          </FormField>
        </div>

        <FormField label={tx(f.message)} htmlFor="cf-message">
          <Textarea
            id="cf-message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={tx(f.messagePlaceholder)}
          />
        </FormField>

        <Button type="submit" variant="primary" iconLeft={<Send size={16} aria-hidden="true" />}>
          {tx(f.send)}
        </Button>
        <p className="text-body-sm text-ink-400">{tx(f.note)}</p>
      </form>
    </Card>
  );
}
