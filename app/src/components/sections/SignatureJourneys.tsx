import { ArrowRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeader, { AccentTitleText } from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import TourCard from '@/components/cards/TourCard';
import { useLocale } from '@/hooks/useLocale';
import { home } from '@/data/home';
import { useContent } from '@/context/ContentContext';

/** Section circuits signature — 3 cartes de voyages personnalisables. */
export default function SignatureJourneys() {
  const { tx } = useLocale();
  const { tours } = useContent();
  const c = home.journeys;

  return (
    <Section tone="cream">
      <Container>
        <SectionHeader
          overline={tx(c.overline)}
          title={<AccentTitleText value={c.title} />}
          description={tx(c.intro)}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tours.slice(0, 3).map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button to="/tours" variant="outline" iconRight={<ArrowRight size={16} />}>
            {tx(c.seeAll)}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
