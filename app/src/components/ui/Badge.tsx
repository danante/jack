import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeTone =
  | 'default' // pastille crème (méta sur fond clair)
  | 'onImage' // pastille sombre translucide (sur une image)
  | 'meta'; // texte + icône, sans fond (lignes de métadonnées)

interface BadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const tones: Record<BadgeTone, string> = {
  default: 'rounded-full bg-cream-200 px-3 py-1 font-medium text-ink-600',
  onImage: 'rounded-full bg-forest-900/70 px-3 py-1 font-medium text-paper backdrop-blur-sm',
  meta: 'text-ink-600',
};

/** Petite étiquette de métadonnée (durée, voyageurs, nombre de photos...). */
export default function Badge({ children, icon, tone = 'default', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-body-sm', tones[tone], className)}>
      {icon}
      {children}
    </span>
  );
}
