import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatItemProps {
  value: ReactNode;
  label: string;
  tone?: 'light' | 'dark';
  className?: string;
}

/** Statistique de réassurance : grand chiffre serif + libellé en overline. */
export default function StatItem({ value, label, tone = 'light', className }: StatItemProps) {
  const isDark = tone === 'dark';
  return (
    <div className={className}>
      <div className={cn('font-serif text-h2 leading-none', isDark ? 'text-paper' : 'text-ink-900')}>
        {value}
      </div>
      <div className={cn('mt-2 text-overline', isDark ? 'text-paper/60' : 'text-ink-400')}>
        {label}
      </div>
    </div>
  );
}
