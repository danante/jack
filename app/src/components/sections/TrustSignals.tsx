import { FileCheck, BarChart3, Building2, ShieldCheck, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLocale } from '@/hooks/useLocale';
import { trust, businessProofs } from '@/data/trust';
import type { TrustIcon } from '@/types';

const icons: Record<TrustIcon, LucideIcon> = {
  file: FileCheck,
  stat: BarChart3,
  building: Building2,
  shield: ShieldCheck,
  star: Star,
};

/** Section « Why you can trust Jack » — preuves d'entreprise (NIF, STAT, enregistrement). */
export default function TrustSignals() {
  const { tx } = useLocale();

  return (
    <Section tone="cream">
      <Container>
        <SectionHeader
          overline={tx(trust.why.overline)}
          title={tx(trust.why.title)}
          description={tx(trust.why.intro)}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {businessProofs.map((proof) => {
            const Icon = icons[proof.icon];
            return (
              <Card key={proof.value} padding="lg" hoverable className="h-full">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-500/10 text-amber-500"
                  aria-hidden="true"
                >
                  <Icon size={22} />
                </span>
                <p className="mt-5 text-overline uppercase text-ink-400">{tx(proof.label)}</p>
                <p className="mt-1 font-serif text-h3 text-ink-900">{proof.value}</p>
                <p className="mt-2 text-body-sm text-ink-600">{tx(proof.description)}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
