import { Quote, Star } from 'lucide-react';
import Card from '@/components/ui/Card';
import { useLocale } from '@/hooks/useLocale';
import type { Testimonial } from '@/types';

/** Carte de témoignage : citation + note (étoiles) + auteur + contexte. */
export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { tx } = useLocale();

  return (
    <Card padding="lg" className="flex h-full flex-col">
      <Quote size={28} className="text-amber-500" aria-hidden="true" />
      <p className="mt-4 flex-1 text-body text-ink-900">{tx(testimonial.quote)}</p>

      <div className="mt-6 border-t border-sand-300 pt-5">
        <div className="flex gap-0.5" aria-label={`${testimonial.rating}/5`}>
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} size={15} className="fill-amber-500 text-amber-500" aria-hidden="true" />
          ))}
        </div>
        <p className="mt-3 font-serif text-h3 text-ink-900">{testimonial.author}</p>
        <p className="mt-1 text-body-sm text-ink-400">{tx(testimonial.meta)}</p>
      </div>
    </Card>
  );
}
