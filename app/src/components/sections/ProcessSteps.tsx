import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import SectionHeader, { AccentTitleText } from '@/components/ui/SectionHeader';
import ProcessStepCard from '@/components/cards/ProcessStepCard';
import { useLocale } from '@/hooks/useLocale';
import { pages } from '@/data/pages';

/** Section « Comment naît un voyage » — 4 étapes numérotées (page About). */
export default function ProcessSteps() {
  const { tx } = useLocale();
  const p = pages.about.process;

  return (
    <Section tone="surface">
      <Container>
        <SectionHeader
          align="center"
          overline={tx(p.overline)}
          title={<AccentTitleText value={p.title} />}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {p.steps.map((step) => (
            <ProcessStepCard key={step.n} step={step} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
