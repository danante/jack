import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardTone = 'light' | 'dark' | 'plain';
type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  padding?: CardPadding;
  hoverable?: boolean;
  className?: string;
  id?: string;
}

const tones: Record<CardTone, string> = {
  light: 'bg-cream-50 border border-sand-300/70 shadow-sm',
  dark: 'bg-forest-800 text-paper shadow-sm',
  plain: '',
};

const paddings: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/** Surface générique (piliers, encarts, étapes...). */
export default function Card({
  children,
  tone = 'light',
  padding = 'md',
  hoverable = false,
  className,
  id,
}: CardProps) {
  return (
    <div
      id={id}
      className={cn(
        'rounded-lg',
        tones[tone],
        paddings[padding],
        hoverable && 'transition-all duration-200 hover:-translate-y-1 hover:shadow-md',
        className,
      )}
    >
      {children}
    </div>
  );
}
