import { Compass, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Card from '@/components/ui/Card';
import { useLocale } from '@/hooks/useLocale';
import type { WhyCard, WhyIcon } from '@/types';

const icons: Record<WhyIcon, LucideIcon> = {
  compass: Compass,
  shield: ShieldCheck,
  tailor: Sparkles,
  direct: MessageCircle,
};

/** Carte « Pourquoi voyager avec Jack » : icône + titre + texte. */
export default function PillarCard({ card }: { card: WhyCard }) {
  const { tx } = useLocale();
  const Icon = icons[card.icon];

  return (
    <Card padding="lg" hoverable className="h-full">
      <span
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-500/10 text-amber-500"
        aria-hidden="true"
      >
        <Icon size={22} />
      </span>
      <h3 className="mt-5 font-serif text-h3 text-ink-900">{tx(card.title)}</h3>
      <p className="mt-3 text-body-sm text-ink-600">{tx(card.text)}</p>
    </Card>
  );
}
