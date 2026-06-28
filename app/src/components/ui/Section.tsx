import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import Reveal from '@/components/ui/Reveal';

type Tone = 'cream' | 'surface' | 'dark';

interface SectionProps {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  id?: string;
  /** Désactive l'apparition animée au défilement si besoin. */
  animate?: boolean;
}

const toneClasses: Record<Tone, string> = {
  cream: 'bg-cream-100 text-ink-900',
  surface: 'bg-cream-50 text-ink-900',
  dark: 'bg-forest-900 text-paper',
};

/** Bloc de section avec rythme vertical, fond thématique et apparition animée. */
export default function Section({
  children,
  className,
  tone = 'cream',
  id,
  animate = true,
}: SectionProps) {
  return (
    <section id={id} className={cn('py-16 lg:py-24', toneClasses[tone], className)}>
      {animate ? <Reveal>{children}</Reveal> : children}
    </section>
  );
}
