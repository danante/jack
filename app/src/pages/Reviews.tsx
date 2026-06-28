import { Star } from 'lucide-react';
import { useOverlayHeader } from '@/context/HeaderModeContext';
import Seo from '@/components/Seo';
import { seo } from '@/data/seo';
import PageHero from '@/components/sections/PageHero';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import GoogleReviews from '@/components/sections/GoogleReviews';
import TrustedByTravelers from '@/components/sections/TrustedByTravelers';
import CtaBanner from '@/components/sections/CtaBanner';
import TestimonialCard from '@/components/cards/TestimonialCard';
import { useLocale } from '@/hooks/useLocale';
import { pages } from '@/data/pages';
import { home } from '@/data/home';
import { useContent } from '@/context/ContentContext';

export default function Reviews() {
  useOverlayHeader();
  const { tx } = useLocale();
  const { reviews } = useContent();
  const c = pages.reviews;

  return (
    <>
      <Seo title={seo.reviews.title} description={seo.reviews.description} path="/reviews" />
      <PageHero overline={tx(c.hero.overline)} title={tx(c.hero.title)}>
        <div className="flex items-center gap-4">
          <div className="flex gap-1" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} className="fill-amber-500 text-amber-500" />
            ))}
          </div>
          <div>
            <span className="font-serif text-h2 text-paper">{c.ratingValue}</span>
            <p className="text-overline uppercase text-paper/60">{tx(c.ratingLabel)}</p>
          </div>
        </div>
      </PageHero>

      <Section tone="cream">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {reviews.map((testimonial) => (
              <TestimonialCard key={testimonial.author} testimonial={testimonial} />
            ))}
          </div>
        </Container>
      </Section>

      <GoogleReviews />
      <TrustedByTravelers />
      <CtaBanner copy={home.finalCta} />
    </>
  );
}
