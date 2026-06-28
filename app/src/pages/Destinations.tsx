import { useOverlayHeader } from '@/context/HeaderModeContext';
import Seo from '@/components/Seo';
import { seo } from '@/data/seo';
import PageHero from '@/components/sections/PageHero';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import CtaBanner from '@/components/sections/CtaBanner';
import RegionCard from '@/components/cards/RegionCard';
import { useLocale } from '@/hooks/useLocale';
import { pages } from '@/data/pages';
import { regions } from '@/data/regions';
import { home } from '@/data/home';

export default function Destinations() {
  useOverlayHeader();
  const { tx } = useLocale();
  const h = pages.destinations.hero;

  return (
    <>
      <Seo
        title={seo.destinations.title}
        description={seo.destinations.description}
        path="/destinations"
      />
      <PageHero overline={tx(h.overline)} title={tx(h.title)} subtitle={tx(h.subtitle)} />
      <Section tone="cream">
        <Container>
          <div className="flex flex-col gap-8">
            {regions.map((region, i) => (
              <RegionCard key={region.slug} region={region} reverse={i % 2 === 1} />
            ))}
          </div>
        </Container>
      </Section>
      <CtaBanner copy={home.finalCta} />
    </>
  );
}
