import { MapPin, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { pages } from '@/data/pages';
import type { Region } from '@/data/regions';

/** Carte de région (page Destinations) : visuel alterné + description + temps forts + CTA. */
export default function RegionCard({ region, reverse = false }: { region: Region; reverse?: boolean }) {
  const { tx } = useLocale();
  const c = pages.destinations;

  return (
    <Card padding="none" hoverable className="overflow-hidden">
      <div className="grid items-stretch md:grid-cols-2">
        {/* Visuel */}
        <div className={cn('relative min-h-56 md:min-h-full', reverse && 'md:order-2')}>
          {region.image ? (
            <img
              src={region.image}
              alt={tx(region.name)}
              loading="lazy"
              decoding="async"
              width={1200}
              height={800}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div
              className="absolute inset-0 bg-linear-to-br from-amber-700/30 via-forest-800 to-forest-900"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Contenu */}
        <div className="flex flex-col p-6 md:p-8">
          <p className="text-overline uppercase text-amber-500">{tx(region.tagline)}</p>
          <h3 className="mt-2 font-serif text-h2 text-ink-900">{tx(region.name)}</h3>
          <p className="mt-3 text-body-sm text-ink-600">{tx(region.description)}</p>

          <p className="mt-5 text-overline uppercase text-ink-400">{tx(c.placesLabel)}</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {region.places.map((p) => (
              <li key={tx(p)} className="flex items-center gap-2 text-body-sm text-ink-600">
                <MapPin size={14} className="shrink-0 text-amber-500" aria-hidden="true" />
                {tx(p)}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Button to="/tours" variant="outline" size="sm" iconRight={<ArrowRight size={16} />}>
              {tx(c.seeTours)}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
