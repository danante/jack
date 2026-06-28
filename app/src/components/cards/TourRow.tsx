import { Clock, Users, Check, MessageCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { useLocale } from '@/hooks/useLocale';
import { cn, formatPrice } from '@/lib/utils';
import { buildWhatsAppUrl } from '@/lib/contact';
import { whatsappMessages } from '@/lib/whatsappMessages';
import { trackWhatsAppClick } from '@/lib/analytics';
import { home } from '@/data/home';
import type { Tour } from '@/types';

/** Carte de circuit horizontale (page Tours) : visuel alterné + temps forts + prix + CTA. */
export default function TourRow({ tour, reverse = false }: { tour: Tour; reverse?: boolean }) {
  const { lang, tx } = useLocale();
  const j = home.journeys;
  const message = whatsappMessages.tour(lang, tx(tour.title));

  return (
    <Card padding="none" hoverable className="overflow-hidden">
      <div className="grid items-stretch md:grid-cols-2">
        {/* Visuel */}
        <div className={cn('relative min-h-56 md:min-h-full', reverse && 'md:order-2')}>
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
        </div>

        {/* Contenu */}
        <div className="flex flex-col p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-4">
            <Badge tone="meta" icon={<Clock size={14} className="text-amber-500" aria-hidden="true" />}>
              {tour.durationDays} {tx(j.daysUnit)}
            </Badge>
            <Badge tone="meta" icon={<Users size={14} className="text-amber-500" aria-hidden="true" />}>
              {tx(tour.travellers)}
            </Badge>
          </div>

          <h3 className="mt-3 font-serif text-h2 text-ink-900">{tx(tour.title)}</h3>
          <p className="mt-2 text-body-sm text-ink-600">{tx(tour.summary)}</p>

          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {tour.highlights.map((h) => (
              <li key={tx(h)} className="flex items-center gap-2 text-body-sm text-ink-600">
                <Check size={15} className="shrink-0 text-amber-500" aria-hidden="true" />
                {tx(h)}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sand-300 pt-5">
            <p className="text-body-sm text-ink-600">
              {tx(j.priceFrom)}{' '}
              <span className="font-serif text-h3 text-ink-900">
                {tour.priceFrom ? formatPrice(tour.priceFrom, lang) : ''}
              </span>{' '}
              {tx(j.perPerson)}
            </p>
            <Button
              href={buildWhatsAppUrl(message)}
              variant="primary"
              size="sm"
              iconLeft={<MessageCircle size={16} aria-hidden="true" />}
              onClick={() => trackWhatsAppClick('tour_row', 'tour')}
            >
              {tx(j.enquire)}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
