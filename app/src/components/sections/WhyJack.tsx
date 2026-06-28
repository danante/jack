import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeader, { AccentTitleText } from '@/components/ui/SectionHeader';
import PillarCard from '@/components/cards/PillarCard';
import { useLocale } from '@/hooks/useLocale';
import { home } from '@/data/home';
import { whyCards } from '@/data/whyJack';

/** Section « Pourquoi voyager avec Jack » — grille 2×2 de piliers. */
export default function WhyJack() {
  const { tx } = useLocale();
  const c = home.why;

  return (
    <Section tone="cream">
      <Container>
        <SectionHeader
          overline={tx(c.overline)}
          title={<AccentTitleText value={c.title} />}
          description={tx(c.intro)}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {whyCards.map((card) => (
            <PillarCard key={card.icon} card={card} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
