import Container from '@/components/ui/Container';
import StatItem from '@/components/ui/StatItem';
import { useLocale } from '@/hooks/useLocale';
import { stats } from '@/data/stats';

/** Bande de réassurance : statistiques + langues parlées. */
export default function TrustBar() {
  const { tx } = useLocale();

  return (
    <section className="border-b border-sand-300 bg-cream-50">
      <Container className="grid grid-cols-2 gap-8 py-10 lg:grid-cols-4 lg:py-12">
        {stats.map((stat) => (
          <StatItem key={stat.value} value={stat.value} label={tx(stat.label)} />
        ))}
      </Container>
    </section>
  );
}
