import Card from '@/components/ui/Card';
import { useLocale } from '@/hooks/useLocale';
import type { Localized } from '@/types';

interface ProcessStep {
  n: string;
  title: Localized;
  text: Localized;
}

/** Carte d'étape numérotée (« Four conversations »). */
export default function ProcessStepCard({ step }: { step: ProcessStep }) {
  const { tx } = useLocale();

  return (
    <Card padding="lg" className="flex gap-5">
      <span className="font-serif text-h1 leading-none text-amber-500" aria-hidden="true">
        {step.n}
      </span>
      <div>
        <h3 className="font-serif text-h3 text-ink-900">{tx(step.title)}</h3>
        <p className="mt-2 text-body-sm text-ink-600">{tx(step.text)}</p>
      </div>
    </Card>
  );
}
