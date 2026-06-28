import { Star } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useLocale } from '@/hooks/useLocale';
import { trust } from '@/data/trust';

/**
 * Section Google Business Profile / Google Reviews — PLACEHOLDER.
 * Aucune API Google connectée à ce stade : note + lien à brancher plus tard.
 */
export default function GoogleReviews() {
  const { tx } = useLocale();
  const g = trust.google;

  return (
    <Section tone="surface">
      <Container>
        <Card padding="lg" className="mx-auto max-w-2xl text-center">
          <p className="text-overline uppercase text-amber-500">{tx(g.overline)}</p>

          <div className="mt-5 flex items-center justify-center gap-3">
            <span
              className="grid h-11 w-11 place-items-center rounded-full bg-cream-50 font-serif text-h3 font-semibold shadow-sm"
              style={{ color: '#4285F4' }}
              aria-hidden="true"
            >
              G
            </span>
            <span className="font-serif text-h3 text-ink-900">{tx(g.title)}</span>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="flex gap-1" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={20} className="fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="font-serif text-h2 text-ink-900">
              {g.rating}
              <span className="text-ink-400"> / {g.ratingMax}</span>
            </span>
          </div>

          <p className="mt-2 text-body-sm text-ink-600">{tx(g.reviewsCount)}</p>
          <p className="mt-1 text-body-sm text-ink-400">{tx(g.verified)}</p>

          <div className="mt-6 flex justify-center">
            <Button href="#" variant="outline">
              {tx(g.cta)}
            </Button>
          </div>

          <p className="mt-4 text-body-sm text-ink-400">{tx(g.note)}</p>
        </Card>
      </Container>
    </Section>
  );
}
