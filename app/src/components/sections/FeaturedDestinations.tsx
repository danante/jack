import { Camera, ArrowRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeader, { AccentTitleText } from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import ImageCard from '@/components/ui/ImageCard';
import Badge from '@/components/ui/Badge';
import { useLocale } from '@/hooks/useLocale';
import { cn } from '@/lib/utils';
import { home } from '@/data/home';
import { useContent } from '@/context/ContentContext';

/** Section destinations phares — mosaïque (1 carte mise en avant + 3 cartes). */
export default function FeaturedDestinations() {
  const { tx } = useLocale();
  const { destinations } = useContent();
  const c = home.destinations;

  return (
    <Section tone="surface">
      <Container>
        <SectionHeader
          overline={tx(c.overline)}
          title={<AccentTitleText value={c.title} />}
          action={
            <Button to="/destinations" variant="ghost" iconRight={<ArrowRight size={16} />}>
              {tx(c.seeAll)}
            </Button>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {destinations.map((d, i) => (
            <ImageCard
              key={d.slug}
              to="/destinations"
              size={d.featured ? 'feature' : 'sm'}
              overline={tx(d.region)}
              title={tx(d.name)}
              alt={tx(d.name)}
              badge={
                d.photos ? (
                  <Badge tone="onImage" icon={<Camera size={13} aria-hidden="true" />}>
                    {d.photos}
                  </Badge>
                ) : undefined
              }
              className={cn(
                d.featured && 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
                !d.featured && i === 1 && 'lg:col-span-2',
              )}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
