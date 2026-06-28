import { ArrowRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeader, { AccentTitleText } from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import TestimonialCard from '@/components/cards/TestimonialCard';
import { useLocale } from '@/hooks/useLocale';
import { home } from '@/data/home';
import { useContent } from '@/context/ContentContext';

/** Section avis clients — preuve sociale (3 témoignages). */
export default function Testimonials() {
  const { tx } = useLocale();
  const { reviews } = useContent();
  const c = home.testimonials;

  return (
    <Section tone="cream">
      <Container>
        <SectionHeader
          overline={tx(c.overline)}
          title={<AccentTitleText value={c.title} />}
          action={
            <Button to="/reviews" variant="ghost" iconRight={<ArrowRight size={16} />}>
              {tx(c.seeAll)}
            </Button>
          }
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.author} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
