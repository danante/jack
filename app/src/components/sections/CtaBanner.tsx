import { MessageCircle } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { useLocale } from '@/hooks/useLocale';
import { buildWhatsAppUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick } from '@/lib/analytics';
import type { Localized } from '@/types';

export interface CtaCopy {
  overline: Localized;
  title: Localized;
  subtitle: Localized;
  button: Localized;
}

/** Bandeau d'appel à l'action réutilisable (dégradé ambre). */
export default function CtaBanner({ copy, source = 'cta_banner' }: { copy: CtaCopy; source?: string }) {
  const { lang, tx } = useLocale();

  return (
    <Section tone="cream">
      <Container>
        <div className="overflow-hidden rounded-xl bg-linear-to-r from-amber-grad-from to-amber-grad-to px-6 py-14 text-center sm:px-12 lg:py-16">
          <p className="text-overline uppercase text-paper/80">{tx(copy.overline)}</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-display-lg text-paper">
            {tx(copy.title)}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body-lg text-paper/85">{tx(copy.subtitle)}</p>
          <div className="mt-8 flex justify-center">
            <Button
              href={buildWhatsAppUrl(whatsappMessages.general(lang))}
              variant="light"
              size="lg"
              iconLeft={<MessageCircle size={18} aria-hidden="true" />}
              onClick={() => trackWhatsAppClick(source, 'general')}
            >
              {tx(copy.button)}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
