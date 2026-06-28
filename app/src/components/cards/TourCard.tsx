import { Clock, Users, MessageCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useLocale } from '@/hooks/useLocale';
import { formatPrice, cn } from '@/lib/utils';
import { buildWhatsAppUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick } from '@/lib/analytics';
import { home } from '@/data/home';
import type { Tour } from '@/types';

/** Carte de circuit (verticale) : visuel + métadonnées + prix + CTA WhatsApp. */
export default function TourCard({ tour }: { tour: Tour }) {
  const { lang, tx } = useLocale();
  const j = home.journeys;

  const message = whatsappMessages.tour(lang, tx(tour.title));

  return (
    <Card padding="none" hoverable className="flex h-full flex-col overflow-hidden">
      {/* Visuel (bloc de repli si pas d'image) */}
      <div className="relative aspect-[3/2] overflow-hidden">
        {tour.image ? (
          <img
            src={tour.image}
            alt={tx(tour.title)}
            loading="lazy"
            decoding="async"
            width={1200}
            height={800}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 bg-linear-to-br from-forest-800 to-forest-900"
            aria-hidden="true"
          />
        )}
        <div className="absolute left-3 top-3">
          <Badge tone="onImage" icon={<Clock size={14} aria-hidden="true" />}>
            {tour.durationDays} {tx(j.daysUnit)}
          </Badge>
        </div>
      </div>

      {/* Contenu */}
      <div className="flex flex-1 flex-col p-6">
        <Badge tone="meta" icon={<Users size={14} className="text-amber-500" aria-hidden="true" />}>
          {tx(tour.travellers)}
        </Badge>
        <h3 className="mt-3 font-serif text-h3 text-ink-900">{tx(tour.title)}</h3>
        <p className="mt-2 text-body-sm text-ink-600">{tx(tour.summary)}</p>

        <div className={cn('mt-6 flex items-center justify-between gap-3', 'pt-2')}>
          <p className="text-body-sm text-ink-600">
            {tx(j.priceFrom)}{' '}
            <span className="font-serif text-h3 text-ink-900">
              {tour.priceFrom ? formatPrice(tour.priceFrom, lang) : ''}
            </span>{' '}
            {tx(j.perPerson)}
          </p>
        </div>

        <Button
          href={buildWhatsAppUrl(message)}
          variant="primary"
          size="sm"
          fullWidth
          iconLeft={<MessageCircle size={16} aria-hidden="true" />}
          className="mt-4"
          onClick={() => trackWhatsAppClick('tour_card', 'tour')}
        >
          {tx(j.enquire)}
        </Button>
      </div>
    </Card>
  );
}
